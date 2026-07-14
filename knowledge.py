import json
import math
import os
import re
from functools import lru_cache
from typing import Dict, List, Optional, Tuple

from config import Config


WORD_RE = re.compile(r"[\w+#./-]+", re.IGNORECASE | re.UNICODE)

CATEGORY_ALIASES = {
    "hostel": ["hostel", "accommodation", "residence", "room", "stay", "छात्रावास", "हॉस्टल", "ವಸತಿ", "ஹாஸ்டல்", "விடுதி", "హాస్టల్", "ഹോസ്റ്റൽ"],
    "library": ["library", "books", "reading", "reading room", "journals", "opac", "digital resources", "पुस्तकालय", "ಲೈಬ್ರರಿ", "நூலகம்", "లైబ్రరీ", "ലൈബ്രറി"],
    "placements": ["placement", "placements", "campus interview", "jobs", "recruiters", "career", "internship", "प्लेसमेंट", "नौकरी", "ಉದ್ಯೋಗ", "வேலைவாய்ப்பு", "ప్లేస్మెంట్", "പ്ലേസ്‌മെന്റ്"],
    "facilities": ["facilities", "sports", "games", "gym", "lab", "auditorium", "campus", "infrastructure", "सुविधा", "सुविधाएं", "खेल", "जिम", "कैंपस", "ಕ್ರೀಡೆ", "ಜಿಮ್", "விளையாட்டு", "ஜிம்", "ఆటలు", "జిమ్", "സൗകര്യം", "സ്പോർട്സ്"],
    "location": ["location", "address", "directions", "navigate", "map", "where", "स्थान", "पता", "मैप", "नक्शा", "दिशा", "ಸ್ಥಳ", "ವಿಳಾಸ", "இடம்", "முகவரி", "స్థానం", "చిరునామా", "സ്ഥലം", "വിലാസം"],
    "contact": ["contact", "phone", "mobile", "call", "mail", "email", "number", "office", "संपर्क", "फोन", "नंबर", "ईमेल", "मेल", "ಸಂಪರ್ಕ", "தொடர்பு", "தொலைபேசி", "సంప్రదింపు", "ఫోన్", "ബന്ധപ്പെടുക", "ഫോൺ"],
    "admissions": ["admission", "admissions", "apply", "application", "join", "eligibility", "documents", "प्रवेश", "आवेदन", "योग्यता", "दस्तावेज", "ಅಡ್ಮಿಷನ್", "சேர்க்கை", "விண்ணப்பம்", "ప్రవేశం", "దరఖాస్తు", "പ്രവേശനം", "അപേക്ഷ"],
    "courses": ["course", "courses", "program", "programmes", "department", "departments", "bca", "bba", "bcom", "ba", "bsc", "mca", "mcom", "msw", "पाठ्यक्रम", "कोर्स", "विभाग", "ಕೋರ್ಸ್", "பாடநெறி", "కోర్సు", "കോഴ്സ്"],
    "vision": ["vision", "mission", "values"],
    "overview": ["history", "overview", "sfs college", "about sfs", "about college"],
}

FOLLOW_UP_WORDS = {"it", "its", "that", "this", "the", "eligibility", "duration", "fee", "fees", "career", "scope", "documents"}
STOP_WORDS = {
    "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "give", "have", "how", "i", "in",
    "is", "me", "of", "on", "or", "please", "show", "tell", "the", "to", "what", "where", "with", "do",
    "does", "about", "available", "college", "sfs"
}


def normalize_text(value: str) -> str:
    return " ".join(value.lower().strip().split())


def tokenize(value: str) -> List[str]:
    return [token for token in WORD_RE.findall(value.lower()) if token not in STOP_WORDS]


def _read_json(filename: str):
    path = os.path.join(Config.DATA_DIR, filename)
    if not os.path.exists(path):
        raise FileNotFoundError(f"Missing data file: {filename}")
    with open(path, "r", encoding="utf-8") as handle:
        return json.load(handle)


@lru_cache(maxsize=1)
def load_knowledge() -> List[Dict]:
    records = _read_json("knowledge.json")
    if not isinstance(records, list) or not records:
        raise ValueError("Knowledge base is empty or invalid.")
    return records


@lru_cache(maxsize=1)
def load_courses() -> List[Dict]:
    return _read_json("courses.json")


@lru_cache(maxsize=1)
def load_contacts() -> Dict:
    return _read_json("contacts.json")


def infer_category(query: str, explicit_topic: Optional[str] = None) -> Optional[str]:
    if explicit_topic:
        topic = normalize_text(explicit_topic)
        if topic in CATEGORY_ALIASES:
            return topic
    normalized = normalize_text(query)
    if re.search(r"\b(bca|bba|bcom|bsc|mca|mcom|msw)\b", normalized):
        return "courses"
    scores = {}
    for category, aliases in CATEGORY_ALIASES.items():
        score = 0
        for alias in aliases:
            alias_norm = normalize_text(alias)
            if alias_norm in normalized:
                score += 4 if " " in alias_norm else 2
        if score:
            scores[category] = score
    if not scores:
        return None
    return max(scores.items(), key=lambda item: item[1])[0]


def is_follow_up(query: str) -> bool:
    tokens = set(tokenize(query))
    return bool(tokens & FOLLOW_UP_WORDS) and len(tokens) <= 6


def search_knowledge(query: str, explicit_topic: Optional[str] = None, last_topic: Optional[str] = None, limit: int = 4) -> Tuple[List[Dict], Optional[str], float]:
    records = load_knowledge()
    normalized = normalize_text(query)
    query_tokens = tokenize(query)
    category = infer_category(query, explicit_topic)
    if not category and last_topic and is_follow_up(query):
        category = last_topic
    if last_topic == "courses" and is_follow_up(query) and any(word in normalize_text(query) for word in ["career", "scope", "eligibility", "duration", "fees", "this course", "its"]):
        category = "courses"

    scored = []
    for record in records:
        title = normalize_text(record.get("title", ""))
        content = normalize_text(record.get("content", ""))
        keywords = [normalize_text(k) for k in record.get("keywords", [])]
        record_tokens = set(tokenize(" ".join([title, content, " ".join(keywords)])))

        score = 0.0
        if category and record.get("category") == category:
            score += 8.0
        elif category:
            score -= 3.0

        for token in query_tokens:
            if token in record_tokens:
                score += 1.0
            if token in title:
                score += 1.5
            if token in keywords:
                score += 2.0

        for keyword in keywords:
            if keyword and keyword in normalized:
                score += 4.0 if " " in keyword else 2.0
        if title and title in normalized:
            score += 5.0

        if query_tokens:
            overlap = len(set(query_tokens) & record_tokens)
            score += overlap / math.sqrt(max(len(record_tokens), 1))

        if score > 0:
            scored.append((score, record))

    scored.sort(key=lambda item: item[0], reverse=True)
    best_score = scored[0][0] if scored else 0.0
    threshold = 5.0 if category else 3.0
    if best_score < threshold:
        return [], category, best_score
    return [record for score, record in scored[:limit] if score >= threshold or record.get("category") == category], category, best_score


def build_context(records: List[Dict]) -> str:
    parts = []
    for record in records:
        parts.append(
            f"Title: {record.get('title')}\n"
            f"Category: {record.get('category')}\n"
            f"Content: {record.get('content')}\n"
            f"Source: {record.get('source')}"
        )
    return "\n\n".join(parts)


def course_by_code(code: str) -> Optional[Dict]:
    code = normalize_text(code)
    for course in load_courses():
        if course.get("code") == code:
            return course
    return None


def detect_course_pair(query: str) -> List[Dict]:
    normalized = normalize_text(query)
    found = []
    for course in load_courses():
        code = course["code"]
        if re.search(rf"\b{re.escape(code)}\b", normalized):
            found.append(course)
    return found[:2]
