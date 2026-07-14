import json
import logging
import os
import tempfile
import uuid
from datetime import date, datetime, timezone
from threading import Lock

from flask import Flask, jsonify, render_template, request

from chatbot import Chatbot, SUPPORTED_LANGUAGES
from config import Config


logging.basicConfig(level=logging.INFO, format="%(levelname)s:%(name)s:%(message)s")

app = Flask(__name__)
app.config.from_object(Config)
bot = Chatbot()
feedback_lock = Lock()
appointment_lock = Lock()

APPOINTMENT_PURPOSES = {
    "Admission Enquiry",
    "Course Enquiry",
    "Campus Visit",
    "General Enquiry",
    "Other",
}
MEETING_TYPES = {"Online Meeting", "Campus Visit"}


def feedback_path() -> str:
    return os.path.join(Config.DATA_DIR, "feedback.json")


def appointments_path() -> str:
    return os.path.join(Config.DATA_DIR, "appointments.json")


def read_feedback() -> list:
    path = feedback_path()
    if not os.path.exists(path):
        return []
    with open(path, "r", encoding="utf-8") as handle:
        data = json.load(handle)
    return data if isinstance(data, list) else []


def write_feedback(entry: dict) -> None:
    with feedback_lock:
        data = read_feedback()
        data.append(entry)
        directory = Config.DATA_DIR
        fd, temp_path = tempfile.mkstemp(prefix="feedback-", suffix=".json", dir=directory, text=True)
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as handle:
                json.dump(data, handle, ensure_ascii=False, indent=2)
            os.replace(temp_path, feedback_path())
        finally:
            if os.path.exists(temp_path):
                os.remove(temp_path)


def read_json_list(path: str) -> list:
    if not os.path.exists(path):
        return []
    with open(path, "r", encoding="utf-8") as handle:
        data = json.load(handle)
    return data if isinstance(data, list) else []


def write_appointment(entry: dict) -> None:
    with appointment_lock:
        data = read_json_list(appointments_path())
        data.append(entry)
        fd, temp_path = tempfile.mkstemp(prefix="appointments-", suffix=".json", dir=Config.DATA_DIR, text=True)
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as handle:
                json.dump(data, handle, ensure_ascii=False, indent=2)
            os.replace(temp_path, appointments_path())
        finally:
            if os.path.exists(temp_path):
                os.remove(temp_path)


def validate_appointment(data: dict) -> tuple[dict, dict]:
    errors = {}
    clean = {
        "meeting_type": str(data.get("meeting_type", "")).strip(),
        "full_name": str(data.get("full_name", "")).strip(),
        "email": str(data.get("email", "")).strip(),
        "phone": str(data.get("phone", "")).strip(),
        "purpose": str(data.get("purpose", "")).strip(),
        "preferred_date": str(data.get("preferred_date", "")).strip(),
        "preferred_time": str(data.get("preferred_time", "")).strip(),
        "message": str(data.get("message", "")).strip(),
    }

    if clean["meeting_type"] not in MEETING_TYPES:
        errors["meeting_type"] = "Please choose how you would like to meet."
    if not clean["full_name"]:
        errors["full_name"] = "Please enter your full name."
    if "@" not in clean["email"] or "." not in clean["email"].split("@")[-1]:
        errors["email"] = "Please enter a valid email address."
    digits = "".join(ch for ch in clean["phone"] if ch.isdigit())
    if len(digits) < 7 or len(digits) > 15:
        errors["phone"] = "Please enter a valid phone number."
    if clean["purpose"] not in APPOINTMENT_PURPOSES:
        errors["purpose"] = "Please select a purpose."
    try:
        requested_date = date.fromisoformat(clean["preferred_date"])
        if requested_date < date.today():
            errors["preferred_date"] = "Please select a date that is not in the past."
    except ValueError:
        errors["preferred_date"] = "Please select a date that is not in the past."
    if not clean["preferred_time"]:
        errors["preferred_time"] = "Please select a preferred time."
    if len(clean["message"]) > 500:
        errors["message"] = "Message is too long."

    return clean, errors


@app.get("/")
def index():
    return render_template("index.html", supported_languages=SUPPORTED_LANGUAGES)


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "groq_configured": bool(Config.GROQ_API_KEY)})


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON request."}), 400

    message = data.get("message", "")
    lang = data.get("language", "en")
    topic = data.get("topic")
    session_id = str(data.get("session_id", "default"))[:80] or "default"

    if lang not in SUPPORTED_LANGUAGES:
        lang = "en"
    if not isinstance(message, str):
        return jsonify({"error": "Message must be text."}), 400
    if len(message) > Config.MAX_MESSAGE_LENGTH:
        return jsonify({"error": "Message is too long."}), 413

    result = bot.answer(message=message, lang=lang, session_id=session_id, topic=topic)
    return jsonify(result)


@app.post("/api/end-chat")
def end_chat():
    data = request.get_json(silent=True) or {}
    session_id = str(data.get("session_id", "default"))[:80] or "default"
    bot.end_chat(session_id)
    return jsonify({
        "reply": "Thank you for using SFS Smart Bot. We hope the conversation was helpful.",
        "show_feedback": True
    })


@app.post("/api/feedback")
def feedback():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON request."}), 400

    rating = str(data.get("rating", "")).strip()
    comment = str(data.get("comment", "")).strip()
    session_id = str(data.get("session_id", "default"))[:80] or "default"

    allowed = {"Helpful", "Somewhat Helpful", "Not Helpful"}
    if rating not in allowed:
        return jsonify({"error": "Invalid feedback rating."}), 400
    if len(comment) > 500:
        return jsonify({"error": "Feedback comment is too long."}), 413

    entry = {
        "rating": rating,
        "comment": comment,
        "session_id": session_id,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }
    try:
        write_feedback(entry)
    except Exception:
        app.logger.exception("Feedback write failed")
        return jsonify({"error": "Could not save feedback right now."}), 500

    return jsonify({
        "message": "Thank you for your feedback. Your feedback helps improve SFS Smart Bot.",
        "show_start": True
    })


@app.post("/api/appointments")
def appointments():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON request."}), 400

    clean, errors = validate_appointment(data)
    if errors:
        return jsonify({"error": "Please correct the highlighted appointment details.", "errors": errors}), 400

    entry = {
        "id": f"APT-{uuid.uuid4().hex[:10].upper()}",
        **clean,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "status": "Requested",
    }
    try:
        write_appointment(entry)
    except Exception:
        app.logger.exception("Appointment write failed")
        return jsonify({"error": "Could not save the appointment request right now."}), 500

    response = {
        "success": True,
        "appointment": entry,
        "message": "Your appointment request has been recorded for this demonstration. Please contact the official SFS College office for final confirmation.",
    }
    if clean["meeting_type"] == "Campus Visit":
        try:
            from knowledge import load_contacts

            contacts = load_contacts()
            response["address"] = contacts.get("address", "")
            response["maps_url"] = contacts.get("maps_url", "")
        except Exception:
            app.logger.warning("Could not load contact address for campus visit", exc_info=True)
    return jsonify(response)


@app.errorhandler(404)
def not_found(_):
    return jsonify({"error": "Not found."}), 404


@app.errorhandler(500)
def server_error(_):
    return jsonify({"error": "A server error occurred."}), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=os.getenv("FLASK_ENV") == "development")
