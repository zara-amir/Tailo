import json
import os
import sqlite3
import urllib.request
import urllib.error
from flask import Flask, request, jsonify, send_from_directory
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__, static_folder=".", static_url_path="")
DB_PATH = "terzi.db"


def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS agent_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            agent TEXT NOT NULL,
            region TEXT NOT NULL,
            lang TEXT NOT NULL,
            payload_json TEXT NOT NULL,
            response_json TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
    )
    conn.commit()
    conn.close()


init_db()


@app.route("/")
def index():
    return send_from_directory(".", "index.html")


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "service": "Terzi Multi-Agent Atelier OS"})


@app.route("/api/terzi", methods=["POST"])
def run_terzi_agent():
    body = request.get_json(silent=True) or {}
    agent = body.get("agent", "voicemeasure")
    region = body.get("region", "pakistan")
    lang = body.get("lang", "en")
    payload = body.get("payload", {})
    image_data_url = body.get("imageDataUrl", "")

    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return jsonify({"error": "No server GEMINI_API_KEY configured; client fallback active."}), 503

    lang_names = {"en": "English", "ur": "Urdu", "pa": "Punjabi", "ps": "Pashto", "sd": "Sindhi"}
    prompt = (
        f"You are Terzi AI, a master tailoring atelier assistant. Region: {region}. "
        f"Output Language: {lang_names.get(lang, 'English')}. Agent: {agent}. "
        f"Include a natural multi-sentence 'spokenSummary' field in {lang_names.get(lang, 'English')}. "
        f"Return ONLY valid JSON. Payload: {json.dumps(payload)}"
    )

    parts = [{"text": prompt}]
    if isinstance(image_data_url, str) and image_data_url.startswith("data:image/"):
        header, _, b64 = image_data_url.partition(",")
        mime = header.split(";")[0].replace("data:", "")
        if b64:
            parts.append({"inlineData": {"mimeType": mime, "data": b64}})

    endpoints = (
        [f"https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent?key={api_key}"]
        if api_key.startswith("AQ.")
        else [f"https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key={api_key}"]
    )

    req_payload = json.dumps({
        "contents": [{"parts": parts}],
        "generationConfig": {"responseMimeType": "application/json"},
    }).encode("utf-8")

    for url in endpoints:
        try:
            req = urllib.request.Request(url, data=req_payload, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=20) as resp:
                raw = json.loads(resp.read().decode("utf-8"))
                text = raw["candidates"][0]["content"]["parts"][0]["text"]
                parsed = json.loads(text)

                conn = sqlite3.connect(DB_PATH)
                conn.execute(
                    "INSERT INTO agent_logs (agent, region, lang, payload_json, response_json) VALUES (?, ?, ?, ?, ?)",
                    (agent, region, lang, json.dumps(payload), json.dumps(parsed)),
                )
                conn.commit()
                conn.close()

                return jsonify(parsed)
        except Exception:
            continue

    return jsonify({"error": "Upstream Gemini quota or network issue; client fallback active."}), 502


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 8080)))
