# SesameLens — Architecture & AI Ops Technical Specification

**Schema Version:** `sesamelens.v1`  
**Components:** `sesamelens-cli/sesamelens.py` (Python 3.10+ stdlib) · `web/engine.js` (Browser JS ES6+)  
**Status:** Working v1 prototype (deterministic pre-flight + interactive UI + unit/parity verification)

---

## 1. Problem Statement & Product Alignment

Enterprise L&D teams using **OpenSesame** combine two complementary products:
- **Marketplace** (`65,000+` pre-vetted courses, `100+` publishers) for universal compliance, safety, communication, and AI literacy foundations.
- **Simon** (AI course builder, `<1 hour` doc-to-course, `70+` translated languages) for company-specific SOPs, policies, and playbooks.

Before uploading an internal document to an AI authoring workflow, three operational failures routinely happen:
1. **Sensitive data leakage:** Internal policies and playbooks often contain emails, phone numbers, SSNs, API keys, internal IPs, or sensitive billing figures.
2. **Wasted SME authoring time:** Teams rebuild universal modules (e.g., *AI literacy fundamentals*, *data privacy basics*) inside Simon instead of sourcing vetted courses from the Marketplace.
3. **Global translation rework:** English idioms (*"boil the ocean"*, *"move the needle"*), long run-on sentences (>26 words), and undefined internal acronyms degrade machine translation quality across up to 70+ languages.

**SesameLens** addresses all three deterministically *before* calling any external LLM.

---

## 2. System Pipeline

```text
Raw Internal Document (.md / .txt)
        │
        ▼
[1] Input Normalization & Title Extraction
        │
        ▼
[2] Deterministic PII & Secret Redaction Gate  ──►  Findings[] + Masked Payload
        │
        ▼
[3] Parallel Signal Analyzers (run on redacted text; stage signals checked against raw text)
    ├── 7-Stage Workforce Reinvention Scorer (word-boundary regex + inflection handling)
    ├── Build-vs-Buy Triage (Simon custom modules vs. Marketplace topic categories)
    ├── Localization Readiness Audit (idiom regex, >26w sentences, acronym glossary)
    ├── Micro-Course Blueprint Builder (minute-balanced module timeline)
    └── Grounded Quiz Extractor (verbatim rule sentences containing must/never/do not/etc.)
        │
        ▼
[4] Schema Contract (`sesamelens.v1` JSON) + 8-Point AI Ops Eval Rubric
        │
        ▼
[5] Exports & Human Sign-Off
    ├── CLI: stdout/file JSON, Markdown report, redacted `.md`
    ├── Web UI: Interactive SVG dashboard, playable quiz, one-click rewrite & re-score
    └── v2 Next Sprint: Post-redaction Claude enrichment + live Marketplace embeddings
```

---

## 3. Redaction Gate Design & Blind-Spot Analysis

| Category | Severity | Pattern Summary | Replacement Token | Known Blind Spot / v2 Fix |
|---|---|---|---|---|
| `email` | `high` | Standard RFC-lite email regex | `[REDACTED_EMAIL]` | Obfuscated `alice [at] org dot com` |
| `ssn` | `critical` | `\b\d{3}-\d{2}-\d{4}\b` | `[REDACTED_SSN]` | Unhyphenated 9-digit strings; false positives on catalog codes |
| `api_key` | `critical` | `\bsk-(?:proj-)?[A-Za-z0-9_-]{12,}\b` | `[REDACTED_API_KEY]` | AWS (`AKIA...`), GitHub (`ghp_...`), JWTs — expand pattern pack or use Gitleaks/detect-secrets |
| `phone` | `medium` | US/CA 10-digit formats | `[REDACTED_PHONE]` | International `+44/+49/+92` formats |
| `ipv4` | `medium` | RFC1918 private prefixes (`10/172/192.*`) | `[REDACTED_INTERNAL_IP]` | Public IPs & IPv6 literals |
| `currency_amount` | `low` | `$` + comma-separated numeric values | `[AMOUNT]` | Flags benign policy thresholds like `$250.00` — classify `threshold` vs. `billing_total` using surrounding context in v2 |

**Critical production gap:** Regex cannot detect free-text person names, postal addresses, or proprietary project codenames. Before processing real customer files in production, chain Microsoft Presidio / spaCy NER + organization-specific blocklists behind this fast regex pass.

---

## 4. Scoring Formulas & Transparent Assumptions

### 4.1 Workforce Reinvention 7-Stage Coverage (`0–100`)
Each stage checks a curated keyword list using **word-boundary + safe suffix matching** (`s|es|ed|ing|ion|ions`) while restricting short/ambiguous acronyms (`ocr`, `sop`, `sla`, `roi`, `trir`, `csat`, `mttr`, `sso`, `ssn`, `vat`, `sev-1`) to strict `\b...\b` boundaries to prevent false hits (e.g., `sla` inside `translation`, `roi` inside `android`).

$$\text{score} = \min\!\left(100,\; \text{round}\!\left(\frac{\text{matched\_hits}}{\max(3,\; \min(5,\; 0.55 \times |\text{keywords}|))} \times 100\right)\right)$$

Status thresholds: `strong >= 65`, `partial 35–64`, `gap < 35`.

### 4.2 Build-vs-Buy Split & SME Hours Saved
- `marketplace_share = round(M / max(1, M + S) * 100)`, `simon_share = 100 - marketplace_share`
- `estimated_sme_hours_saved = round(M * hours_per_topic, 1)` where default `hours_per_topic = 1.8` (user-adjustable in the web UI between `0.5` and `4.0` hrs/topic).
- **Important caveat:** This is a planning heuristic, not a guaranteed SLA. Validate against OpenSesame's real internal SME authoring benchmarks during onboarding.

### 4.3 Localization Readiness (`18–100`)
$$\text{readiness} = \text{clamp}_{[18,100]}\!\left(100 - 9 \cdot N_{\text{idioms}} - 4 \cdot N_{\text{long\_sentences>26w}} - 2 \cdot \max(0,\; N_{\text{acronyms}} - 2)\right)$$

Applying the built-in plain-language idiom rewrites on `ai-acceptable-use-policy.md` removes all 3 idioms (`+27` pts), while the slightly longer expanded wording pushes one sentence past 26 words (`-4` pts; long sentences `1 → 2`) — yielding a net readiness jump of **63 → 86 (+23 pts)** and flipping the Eval Gate from **7/8 (88%) → 8/8 (100%)**.

---

## 5. `sesamelens.v1` JSON Contract

Top-level keys emitted identically by Python CLI and browser JS:

```json
{
  "schema_version": "sesamelens.v1",
  "generated_at_utc": "ISO-8601 timestamp",
  "engine_mode": "deterministic_preflight_stdlib | deterministic_preflight_browser",
  "document": { "title": "string", "department": "string", "word_count": 417, "section_count": 6, "target_course_minutes": 15 },
  "data_governance_pii": { "total_sensitive_tokens": 7, "findings": [ { "category": "email", "severity": "high", "count": 2, "samples_masked": ["le...le"] } ], "redacted_preview_chars": 2956 },
  "workforce_reinvention_7_stages": [ { "stage": "string", "description": "string", "score": 100, "status": "strong", "matched_signals": ["..."] } ],
  "build_vs_buy_triage": { "recommended_split_percent": { "build_custom_in_simon": 60, "source_from_marketplace": 40 }, "estimated_sme_hours_saved": 7.2, "simon_custom_modules": [], "marketplace_recommendations": [] },
  "localization_audit": { "target_languages": 70, "readiness_score": 63, "idiom_flags": [], "long_sentence_count": 1, "long_sentence_examples": [], "acronyms_to_define_in_glossary": [] },
  "simon_blueprint": { "target_minutes": 15, "modules": [], "grounded_quiz_items": [] },
  "eval_rubric": { "score": "7/8", "pass_rate_percent": 88, "checks": [] }
}
```

---

## 6. 8-Point AI Ops Eval Rubric

1. **Sensitive Data Scan Performed** — confirms that the pattern scan ran; a human must review the output before sharing.
2. **Minimum Source Substance (`>=150 words`)** — flags thin drafts unsuitable for a full micro-course.
3. **Governance Signal Present (Stage 3 `>=50`)** — ensures guardrails/accountability appear.
4. **Impact Measurement Defined (Stage 6 `>=35`)** — ensures KPIs, SLAs, or metrics are tracked.
5. **Cross-Stage Coverage (`>=5` of 7 stages `>=35`)** — discourages fragmented policies.
6. **Localization Ready (`>=75/100`)** — blocks idiom-heavy drafts before 70-language translation.
7. **Grounded Quiz Items Extracted (`>=2`)** — verifies actionable, testable rules exist.
8. **Deterministic + Reproducible Output** — confirms typed schema generation without fabricated content.

---

## 7. Production v2 Roadmap (Claude + Simon Integration)

1. **Semantic Marketplace Matching:** Replace static keyword lists with hybrid BM25 + vector retrieval against real OpenSesame Marketplace metadata (`65,000+` courses), filtered by publisher quality and language availability.
2. **Post-Redaction Claude Micro-Prompting:** Pass *only* `[REDACTED_*]` payloads + `sesamelens.v1` JSON into Claude with strict JSON-schema tool output:
   - Rewrite long sentences (>26 words) while preserving legal meaning.
   - Generate plausible role-specific quiz distractors with mandatory verbatim `source_citation` quotes.
   - Adapt examples per learner persona (warehouse floor vs. Tier-2 support vs. FP&A).
3. **Human-in-the-Loop Telemetry:** Log SME accept/edit/reject rates and human edit distance per module so AI Ops can prove measurable accuracy and hours saved across cohorts.
4. **CI/CD Eval Suite:** Build a golden set of 30+ anonymized policies/SOPs covering edge cases (non-English snippets, tables, duplicate thresholds, missing metrics) and fail deploys if redaction recall or schema validation regresses.
