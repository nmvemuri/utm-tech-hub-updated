# Universal Tech Movement — Tech Support Hub

A static website that serves as the main hub for the Austin community to access
free tech support across **WiFi, Hardware, Software, and Jobs** — plus volunteer
events, donations, and an AI assistant.

Built to spec from **UTM Brand Guidelines 2026** (colors, Montserrat font, logo).

## Run the local preview server

```bash
cd ~/utm-tech-hub
python3 serve.py            # → http://localhost:8000
# or pick a port:
python3 serve.py 5500
```

The server disables caching, so edits appear on refresh. Press `Ctrl+C` to stop.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home hub — hero with live chatbot demo, "What do you need help with" categories, volunteer events, donate, and contact. |
| `resource-library.html` | Extended, filterable grid of all support resources. |
| `ask-ai.html` | Full-page AI assistant (Gemini-style layout). |
| `my-utm.html` | Placeholder for the personalized UTM dashboard (intentionally empty for now). |

## Structure

```
utm-tech-hub/
├── index.html
├── my-utm.html
├── resource-library.html
├── ask-ai.html
├── serve.py            # local preview server
├── css/styles.css      # brand tokens + all styles
├── js/chat.js          # in-browser demo assistant (swap in a real LLM later)
├── js/main.js          # nav, donate selector, filters, demo forms
└── assets/             # logo, icon, Austin skyline (extracted from brand PDF)
```

## Brand reference (from the guidelines)

| Token | Hex | Use |
|-------|-----|-----|
| Primary | `#045184` | Foundational color |
| Secondary | `#5B2D82` | Secondary |
| Tertiary | `#000000` | Text / tertiary |
| Accent | `#6ECDDD` | UTM icon / innovation accent |
| CTA | `#FFDD03` | Calls-to-action, hyperlinks, outcomes |
| Campaign | `#4A5568` | Fundraising / giving campaigns |

**Font:** Montserrat (alternatives: Arial, Calibri).

## Notes / next steps

- The chatbot (`js/chat.js`) is a keyword-based demo with no backend. To make it
  real, replace `UTMChat.getReply()` with a call to your LLM endpoint.
- Donation and contact forms are demo-only (no submission backend).
- `my-utm.html` is the empty personalized-database page to be wired up later.
