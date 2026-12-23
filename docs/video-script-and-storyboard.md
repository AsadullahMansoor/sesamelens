# Video Script & Storyboard — OpenSesame AI Intern Creative Project

Two ready-to-record options — both safely under OpenSesame's **5-minute maximum**:
- **Primary Cut (4:15):** Best balance of personal warmth + live interactive *SesameLens* demo.
- **Fast Cut (2:30):** Punchy option if you prefer a tight screen-share walkthrough.

> **Before recording:** Open `web/index.html`, click **Customize**, replace every `[Draft]` field (your name, school, and real STAR story in Q2), and click **Save & Update Page**. Open `presentation/deck.html` in a second browser tab so both stay synced.

---

## Primary Script — 4:15 Runtime

### 0:00 – 0:25 | Hook & Intro *(Deck Slide 1)*
- **On screen:** Webcam corner bubble + Slide 1 (*SesameLens: Turning Messy Docs into Governed, Global Learning*).
- **Say:**
  > "Hi OpenSesame team — I'm **[Your Name]**, studying **[Your Major/Program]** at **[Your School]**. Instead of writing a cover letter about being curious about AI, I built something tailored to your two flagship products — **Simon** and the **65,000+ Marketplace** — and your **AI and Data Ops** team. Let me walk you through why I want to be here, the strengths I bring, and the live prototype I built."

### 0:25 – 1:15 | Q1: Career Fit & 12-Week Plan *(Deck Slides 2–4 → optional flash to `#q1`)*
- **On screen:** Slide 2 → Slide 3 → Slide 4 (click briefly onto the 16-team explorer in `web/index.html`).
- **Say:**
  > "First, how does OpenSesame fit my long-term goals? What drew me to **AI and Data Ops (Workforce Reinvention)** is that you treat AI as daily operational work — using tools like Claude, clean data, and evals to help real teams, not just running science experiments.
  >
  > Over a 12-week summer, I'd structure my time around your own 7 Stages: spending Weeks 1–3 shadowing partner teams like Catalog, Customer Success, and Legal to map real bottlenecks; Weeks 4–6 prototyping 1–2 small automations with guardrails; Weeks 7–9 teaming up with other interns for the **Intern AI Hackathon**; and Weeks 10–12 proving measurable impact and documenting playbooks that outlive the summer. Long-term, I want to grow into an Applied AI / Data Ops engineer focused on trustworthy enterprise AI adoption."

### 1:15 – 2:00 | Q2: Strengths, Values & Real Example *(Deck Slides 5–6)*
- **On screen:** Slide 5 (with *your real STAR story filled in*) → Slide 6 (*Guardrails before prompts*).
- **Say:**
  > "Second, what strengths and values do I bring? OpenSesame highlights **Care**, **Growth mindset**, and **Collaboration**. For me, *Care* means never sacrificing learner safety or privacy for demo speed. *Growth mindset* means treating bugs and failed tests as fast feedback. And *Collaboration* means shipping artifacts that engineers, CSMs, and SMEs can all actually use.
  >
  > One real example is **[share your 25-second STAR story: Situation → Task → Action → measurable Result]**. That's the exact mindset I bring to AI Ops — input hygiene, deterministic guardrails, typed schemas, human review, and reproducible evals *before* prompt engineering."

### 2:00 – 3:45 | Q3 Live Demo: *SesameLens* *(Switch to `web/index.html#q3`!)*
- **On screen:** Live browser workbench on `AI Acceptable Use Policy` (70 langs, 15 min). Click through 4 tabs smoothly:
  1. **Overview & Eval Gate (2:00–2:20):** Point out `7/8 (88%)`, `7 PII tokens`, `60/40 split`, `63/100 translation ready`.
  2. **PII & Governance Diff (2:20–2:40):** Highlight SSN, API key, email, internal IP, phone masked *before* any LLM call.
  3. **Build vs. Buy Triage (2:40–3:00):** Toggle to `Warehouse Forklift & AMR SOP` briefly to show **86% custom Simon** vs. `AI Policy`'s **40% Marketplace** — drag the transparent *SME hrs/topic* slider live!
  4. **Localization Audit (3:00–3:25):** Switch back to `AI Policy`, click **`Apply 3 Plain-Language Rewrites & Re-Score`** live! Watch score jump **`63 → 86 (+23 pts)`** and Eval Gate hit **`8/8 (100%)`**!
  5. **Simon Blueprint & Playable Quiz (3:25–3:45):** Click one quiz answer so viewers see the verbatim policy citation pop up.
- **Say:**
  > "Third, here's **SesameLens**, a working Python CLI plus zero-login browser workbench I built for this application. Suppose a Legal or Ops team wants to turn an internal policy into a Simon course translated into 70 languages.
  >
  > Step one is a **deterministic PII redaction gate** — here it catches 7 sensitive tokens like an SSN, API key, and internal IP before any LLM ever sees the document.
  >
  > Step two scores **Workforce Reinvention 7-stage coverage** and runs **Build-vs-Buy triage**: notice how the *AI Policy* routes 40% of universal literacy topics to the **Marketplace** — saving an estimated 7.2 SME hours with an adjustable assumption slider — while the *Warehouse AMR SOP* routes **86% custom to Simon** because lidar lanes are site-specific.
  >
  > Step three audits **translation readiness**. Notice these three English idioms — *'move the needle'*, *'boiling the ocean'*, *'deep end without a paddle'*. With one click I rewrite them in clear international English — readiness jumps from **63 to 86** (and it honestly flags one sentence crossing 26 words for splitting!), while our eval gate flips from **7/8 to 8/8**.
  >
  > Finally, SesameLens exports a minute-balanced **Simon blueprint** and **grounded quiz checks** that cite the exact policy sentence verbatim."

### 3:45 – 4:15 | Honesty, Future Vision & Close *(Deck Slides 10–12)*
- **On screen:** Slide 10 (briefly) → Slide 11 → Slide 12.
- **Say:**
  > "I also want to be honest about tradeoffs: today SesameLens runs 100% deterministically — no login, no hallucinations, 5/5 Python unit tests passing and verified parity with the browser JS. Regex misses free-text names and indirect synonyms, so v2 would pair this pre-flight gate with NER and **Claude** for richer scenario distractors and semantic Marketplace matching.
  >
  > What excites me most about AI in learning and work is turning static policies into living, localized learning while keeping humans firmly accountable — that's the exact Workforce Reinvention story I'd love to build with you. The live app, deck, and source are all linked in my application with no login required. Thanks for watching!"

---

## Fast-Cut Outline — 2:30 Runtime

| Timestamp | Visual | Core Beat |
|---|---|---|
| **0:00–0:20** | Slide 1 + webcam | Intro + why a live prototype instead of a cover letter |
| **0:20–0:50** | Slide 3 + Slide 4 | Q1: AI & Data Ops fit + 12-week plan + Intern AI Hackathon |
| **0:50–1:15** | Slide 5 | Q2: Care / Growth / Collaboration + 1 crisp STAR result |
| **1:15–2:10** | Live `web/index.html#q3` | Q3 demo: PII Diff → AMR vs. AI Policy triage → click **Plain Rewrites (63 → 86)** → click Quiz citation |
| **2:10–2:30** | Slide 10 + Slide 12 | Honest v1 limits + Claude v2 vision + link CTA |

---

## Recording & Hosting Tips
- **Audio > camera:** A quiet room and clean headset mic beat 4K video every time.
- **Zoom browser to 110%** when showing `web/index.html#q3` so text stays crisp at 1080p.
- **Test the live click** (*Apply 3 Plain-Language Rewrites*) once before recording; refresh the page right before Take 1 so the document resets cleanly to `63/100`.
- **Upload to YouTube (Unlisted)** or **Loom / Google Drive (Anyone with link)** and verify it plays cleanly in an **Incognito** window.
