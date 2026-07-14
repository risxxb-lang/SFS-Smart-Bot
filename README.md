# SFS Smart Bot

SFS Smart Bot is a Flask-based AI college enquiry chatbot for St. Francis de Sales College (Autonomous), Bengaluru.

Tagline: **Your Smart Guide to SFS College**

Developer: **Rishab Vishwakarma**

## Features

- Full-page responsive chat interface
- Official SFS College logo in the header, bot avatar and favicon
- Quick actions for admissions, courses, departments, placements, hostel, library, facilities, campus, location, contact and FAQ
- Server-side Groq AI integration
- Local JSON knowledge base built from official SFS College website information
- Ranked retrieval before calling Groq, so unrelated topics do not fall back to About/Vision
- Fixed identity and greeting replies
- SFS-only scope protection
- Prompt-injection and secret-protection checks
- English, Hindi, Kannada, Malayalam, Tamil and Telugu language controls
- Dark mode
- End Chat confirmation and local feedback storage
- Contact actions and map display without exposing any API key

## Folder Structure

```text
SFS-Smart-Bot/
  app.py
  chatbot.py
  knowledge.py
  config.py
  requirements.txt
  .env.example
  .gitignore
  README.md
  data/
    knowledge.json
    courses.json
    contacts.json
    faq.json
    feedback.json
  templates/
    index.html
  static/
    css/style.css
    js/script.js
    images/sfs_logo.png
```

## Python Requirement

Use Python 3.10 or newer.

## Setup

Create and activate a virtual environment:

```bash
python -m venv .venv
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create your environment file:

```bash
copy .env.example .env
```

Open `.env` and add your Groq API key:

```text
GROQ_API_KEY=your_real_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

Do not commit `.env`.

## Official Logo

The official logo is stored at:

```text
static/images/sfs_logo.png
```

Replace this file only with the official supplied SFS College logo if you need to update it. Keep the same filename.

## Run

```bash
python app.py
```

Open:

```text
http://127.0.0.1:5000
```

## Feedback Storage

Feedback is stored locally in:

```text
data/feedback.json
```

The app writes feedback with a rating, optional comment, session id and timestamp. It does not store API keys.

## Updating Knowledge

Edit the JSON files in `data/` to update college information. Keep each `knowledge.json` record focused on one topic and include:

- `id`
- `category`
- `title`
- `content`
- `keywords`
- `source`

Use official SFS College sources only. Do not add guessed facts.

## Troubleshooting

- If Groq replies fail, check `GROQ_API_KEY`, `GROQ_MODEL` and internet access.
- If the app still runs without a Groq key, it will use deterministic local knowledge responses.
- If feedback cannot be saved, check that `data/feedback.json` exists and is writable.
- If the logo does not appear, check that `static/images/sfs_logo.png` exists.
- If a question returns the SFS-only message, make the question clearly related to SFS College or use a quick action.

## Security Notes

- Groq API calls happen only on the Flask server.
- The API key is never sent to JavaScript or HTML.
- `.env` is ignored by git.
- User messages are rendered safely as text in the browser.
