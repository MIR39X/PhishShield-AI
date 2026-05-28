# PhishShield AI

**Know the threat. Know the attacker.**

Paste a suspicious email or URL. Get the threat score, the red flags, the attack technique, what the attacker wanted, and exactly what to do next — in under 3 seconds.

![PhishShield AI](https://img.shields.io/badge/status-live-brightgreen?style=flat-square)
![lablab.ai](https://img.shields.io/badge/lablab.ai-hackathon-orange?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![Cost](https://img.shields.io/badge/infrastructure-$0-success?style=flat-square)

---

## What it does

Most phishing detectors say *"this is phishing"* and stop there. PhishShield goes further — it explains **why** it's dangerous, **who** is attacking you, **what they wanted**, and **what you should do right now**.

| Output | Description |
|---|---|
| **Threat Score** | 0–100 risk rating with animated gauge |
| **Verdict** | Safe / Suspicious / Dangerous |
| **Red Flag Indicators** | Specific findings, not vague warnings |
| **Attack Technique** | e.g. CEO Fraud, Credential Harvesting |
| **Attacker's Goal** | What they were actually trying to steal |
| **What To Do** | Concrete next steps with copy button |

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | React + Tailwind CSS |
| AI Engine | Powered by AI (via API) |
| URL Scanner | VirusTotal API — 70+ engines |
| Hosting | Vercel |

---

## Getting Started

### 1. Clone

```bash
git clone https://github.com/your-username/phishshield
cd phishshield
```

### 2. Install

```bash
npm install
```

### 3. Configure environment

Create a `.env` file in the root:

```env
REACT_APP_OPENROUTER_KEY=your_key_here
REACT_APP_VT_KEY=your_virustotal_key_here
```

Get your free keys:
- **AI API key** — [openrouter.ai](https://openrouter.ai) (free tier)
- **VirusTotal** — [virustotal.com](https://virustotal.com) (500 req/day free)

### 4. Run

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── api/
│   ├── openrouter.js      # AI phishing analysis
│   └── virustotal.js      # Live URL scanning
├── components/
│   ├── LandingPage.jsx    # Hero, features, how-it-works
│   ├── AnalyzerPage.jsx   # Main analyzer view
│   ├── InputTabs.jsx      # Email / URL input
│   ├── ResultsPanel.jsx   # All result cards
│   ├── ThreatGauge.jsx    # Animated 0-100 score meter
│   ├── VerdictBadge.jsx   # Safe / Suspicious / Dangerous
│   ├── IndicatorCards.jsx # Numbered red flag list
│   ├── AttackerGoalBox.jsx# The differentiator card
│   ├── UserActionPanel.jsx# What to do next
│   └── ExamplesPanel.jsx  # Pre-loaded phishing samples
└── utils/
    └── scoreCalculator.js # Merge AI + VT scores
```

---

## Deploy

```bash
# Deploy to Vercel
vercel --prod
```

Add `REACT_APP_OPENROUTER_KEY` and `REACT_APP_VT_KEY` as environment variables in the Vercel dashboard.

---

## How the scoring works

The final threat score combines two independent signals:

- **AI analysis (70%)** — semantic analysis of email content, domain patterns, urgency language, social engineering cues
- **VirusTotal scan (30%)** — live check against 70+ security engines (URL mode only)

If VirusTotal flags a URL as strongly malicious, a minimum score floor of 75 is enforced regardless of the AI score.

---

## Pre-loaded Examples

Three real-world phishing samples are built in for instant demos:

| Sample | Type |
|---|---|
| PayPal Account Suspended | Credential Theft |
| CEO Wire Transfer Request | Business Email Compromise |
| Spotify Newsletter | Safe (baseline) |

---

## Built by

**Arsal** — FAST NUCES, Cybersecurity  
lablab.ai Hackathon 2026
