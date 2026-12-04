# Terzi — Connected Multi-Agent Atelier OS

**Terzi** is a connected multi-agent tailoring atelier operating system built to modernize custom clothing workshops from first client measurement to final garment handover. Instead of treating orders, styling, cloth cutting, and quality checks as separate manual chores, **Terzi** links four specialized AI agents onto a single live order ledger with dual **Pakistan Atelier** and **Global Atelier** workspaces.

---

## 1. Market Opportunity: Local & Global Scale

Custom and made-to-measure tailoring sits inside a massive global apparel market worth **hundreds of billions of dollars**, driven by rising demand for personalized fit, bridal and festive couture, corporate and ceremonial wear, and sustainable small-batch production.

At the same time, **Pakistan** has one of the world's richest custom tailoring cultures. Across **Lahore**, **Karachi**, **Islamabad**, **Faisalabad**, **Multan**, **Peshawar**, and smaller towns, millions of unstitched lawn, khaddar, boski, linen, silk, and festive suits are bought every season and handed to neighborhood *darzis* and boutique ateliers. Most of these workshops still rely on paper notebooks, chalk marks, memory, and scattered **WhatsApp** chats.

## 2. Core Pain Points in Today's Tailoring Workshops

- **Measurement & Fit Mistakes:** Handwriting numbers on paper slips or relying on memory causes wrong lengths, tight sleeves, or uneven collars that ruin expensive cloth and force costly rework.
- **Wasted Fabric & Unsold Katran:** Every cut leaves offcuts (**Katran** in Pakistan, remnants or offcuts in global tailoring) that often sit in sacks or get discarded instead of being turned into matching potli bags, cuffs, pocket squares, or trim kits.
- **Language & Literacy Barriers:** Master tailors and workshop staff who think and speak naturally in **Urdu**, **Punjabi**, **Pashto**, or **Sindhi** face friction using English-only software or complex spreadsheets.
- **Disconnected Styling & Handover:** Design ideas, cutting notes, balance dues, and pickup updates live in different places, causing missed deadlines, awkward payment reminders, and client frustration.

## 3. How Terzi Saves Time, Money & Resources

- **Fewer Rework Cycles:** Syncs client measurements, fit memory notes, and style specs across every stage before scissors touch the fabric.
- **Higher Fabric & Scrap Recovery:** Guides layout and grain alignment while highlighting leftover offcut sizes and practical ways to turn scraps into extra profit.
- **Faster Daily Operations:** Turns spoken or typed notes into structured orders, locks chosen design specs onto the active order, tracks pending balances automatically, and drafts pickup messages in one click.
- **Inclusive Voice & Local Language Support:** Lets artisans speak or read aloud in **English**, **Urdu**, **Punjabi**, **Pashto**, and **Sindhi**, with right-to-left layout support where needed.

## 4. The Four Connected Agents

1. **VoiceMeasure:** Captures spoken or typed client orders, spots returning client fit adjustments, extracts measurements, quotes, and advances, and creates a synced order on the ledger.
2. **StyleStudio AI:** Inspects uploaded fabric photos and occasion notes to generate **3 tailored styling concepts** with estimated costs that can be locked directly onto the active order.
3. **CutCheck Vision:** Reviews unstitched cloth photos alongside measurements and specs to outline cutting steps, estimate cloth savings, and turn **Katran** or remnants into extra revenue.
4. **QualityPass QC:** Evaluates finished garment photos against recorded specs and pending balances to issue a quality score, draft a ready-to-send **WhatsApp** pickup alert, and read full reports aloud.

## 5. Navigation & How to Use Terzi

### 5.1 Top Bar Controls

- **Mode Switcher (Pakistan PK vs Global Atelier):** Switch between the deep emerald **Pakistan Atelier** workspace and the midnight indigo **Global Atelier** workspace at any time.
- **Language & RTL Selector (Pakistan Mode):** Switch between **English**, **Urdu**, **Punjabi**, **Pashto**, and **Sindhi**, automatically adapting right-to-left layout direction where needed.
- **AI Engine Button:** Connect a live **Gemini** or **Google Cloud** key in your browser for live inference, or run seamlessly on the built-in structured engine.

### 5.2 Sidebar & Connected Pipeline

- **Main Navigation:** Jump between **Order Ledger**, **VoiceMeasure**, **StyleStudio AI**, **CutCheck Vision**, and **QualityPass QC** (or use the horizontal strip on mobile).
- **Active Pipeline Order:** Pick any order in the sidebar to sync its measurements, fabric, notes, and pending balance across the workflow stages.
- **Craft Terms Card:** Quick reference of regional tailoring terms such as **Gala**, **Daman**, **Chaak**, **Bazu**, **Shalwar**, and **Katran** in Pakistan mode, or **Armscye**, **Hemline**, **Inseam**, **Interfacing**, and **Lapel** in Global mode.

### 5.3 Step-by-Step Workflow

1. **Manage & Track in Order Ledger:** Search orders, filter by stage (**Intake**, **Cut Verified**, **Stitching**, **QC Certified**, **Delivered**), advance stages in one click, add new orders, or click any row to settle pending balances and copy a pickup alert.

2. **Capture Orders in VoiceMeasure:** Speak with the microphone or type order notes, load a returning client example, run the agent to create a synced order, and click **Read Full Guide** to hear the full spoken summary.

3. **Design & Lock Specs in StyleStudio AI:** Upload a cloth photo, review the **3 generated styling concepts** and estimated costs, click **Lock Spec to Order** on your chosen option, or print the spec sheet.

4. **Verify Cuts & Scrap Value in CutCheck Vision:** Upload an unstitched cloth photo, run the agent to inspect cutting steps and **Katran** or remnant resale value, toggle the chalk alignment overlay if desired, and move to **QualityPass**.

5. **Inspect & Dispatch in QualityPass QC:** Upload a finished garment photo, check the order specs and pending balance, run the final quality audit, copy the **WhatsApp** pickup message, and mark the order **Delivered**.

## 6. Everyday Use Cases

- **Eid & Wedding Rush in Pakistan:** A boutique in **Lahore** or **Karachi** logs dozens of embroidered lawn, khaddar, and festive suits quickly, locks neck and daman border choices, saves embroidered **Katran** for matching potli bags or cuffs, and sends clear pickup alerts with remaining balances.
- **Returning Client Fit Adjustments:** A regular client asks for a slightly looser waist or updated sleeve length than their previous suit without re-measuring from scratch.
- **Bespoke Suiting & Couture Studios:** A global tailor checks cloth layout, turns wool or linen remnants into pocket squares or trim, runs final quality checks, and coordinates client collection cleanly.
- **Hands-Free Workshop Floor:** A master tailor listens to spoken multi-sentence summaries in **Urdu**, **Punjabi**, **Pashto**, **Sindhi**, or **English** while working at the cutting or sewing station.

## 7. Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | HTML5, Tailwind CSS, Vanilla JavaScript, Web Speech API, Browser Storage Persistence |
| **Backend & Database** | Python, Flask, SQLite |
| **AI & Cloud** | Google Cloud and Gemini APIs for multimodal reasoning and natural voice readouts, paired with an instant built-in structured fallback engine |

## 8. Quick Start

1. Open `index.html` directly in any browser or deploy to **Vercel** or **GitHub Pages**.
2. **Optional: Run the local Python backend with SQLite logging:**
   - Install dependencies from `requirements.txt`.
   - Copy `.env.example` to `.env` and add your key.
   - Run `python server.py`.
