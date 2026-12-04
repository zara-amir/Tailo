Terzi — Connected Multi-Agent Atelier OS

Terzi is a multi-agent tailoring atelier operating system built for the DevFest Pakistan 2026 Buildathon (Agents of Change). It connects four multimodal AI agents onto a unified order ledger with dual Pakistan Atelier (5-language RTL support in English, Urdu, Punjabi, Pashto, and Sindhi) and Global Atelier workspaces.

Multi-Agent Pipeline

VoiceMeasure: Captures spoken/typed orders, detects returning client fit deltas, and logs measurements.

StyleStudio AI: Analyzes fabric photos and occasion notes to generate 3 tailored design concepts with pricing.

CutCheck Vision: Verifies cutting grain/border alignment and monetizes leftover fabric scraps (Katran / remnants).

QualityPass QC: Audits finished garments against recorded specs, drafts WhatsApp pickup messages, and reads full reports aloud via natural TTS.

Tech Stack

Frontend: HTML5, Tailwind CSS, Vanilla JavaScript (ES6+), Web Speech API, LocalStorage Persistence

Backend & Database: Python 3, Flask, SQLite (terzi.db)

AI & Cloud: Google Cloud Vertex AI / Gemini API (gemini-2.5-flash / gemini-3-flash-preview & gemini-2.5-flash-preview-tts)

Quick Start

Open index.html directly in any browser (or deploy statically on Vercel / GitHub Pages).

Optional local Python backend:

pip install -r requirements.txt
cp .env.example .env
python server.py
