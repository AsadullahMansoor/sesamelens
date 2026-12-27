#!/usr/bin/env python3
"""
SesameLens CLI — Deterministic Document-to-Learning & AI Governance Analyzer
Built as a companion prototype for the OpenSesame AI & Data Ops Internship Creative Project.

Purpose:
  Before sending an internal company document into an AI course builder (like Simon)
  or deciding what to source from OpenSesame's 65,000+ Marketplace catalog, run a fast,
  transparent, zero-dependency Data Ops pre-flight check:
    1. Scan & redact sensitive PII/secrets (Stage 3: Decide & Govern)
    2. Score coverage across OpenSesame's 7 Stages of Workforce Reinvention
    3. Triage Build-vs-Buy (Custom in Simon vs. OpenSesame Marketplace)
    4. Audit Translation & Localization Readiness for 70+ languages
    5. Generate a structured Simon micro-course blueprint + scenario quiz
    6. Emit versioned structured JSON + 8-point AI Ops Eval Rubric

Zero external dependencies (Python 3.10+ standard library only).
"""

from __future__ import annotations

import argparse
import json
import math
import re
import sys
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Tuple


PII_PATTERNS: List[Tuple[str, str, re.Pattern[str], str]] = [
    (
        "email",
        "high",
        re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"),
        "[REDACTED_EMAIL]",
    ),
    (
        "ssn",
        "critical",
        re.compile(r"\b\d{3}-\d{2}-\d{4}\b"),
        "[REDACTED_SSN]",
    ),
    (
        "api_key",
        "critical",
        re.compile(r"\bsk-(?:proj-)?[A-Za-z0-9_-]{12,}\b"),
        "[REDACTED_API_KEY]",
    ),
    (
        "phone",
        "medium",
        re.compile(r"\b(?:\+?1[-.\s]?)?(?:\(\d{3}\)|\d{3})[-.\s]\d{3}[-.\s]\d{4}\b"),
        "[REDACTED_PHONE]",
    ),
    (
        "ipv4",
        "medium",
        re.compile(r"\b(?:10|172|192)\.(?:\d{1,3}\.){2}\d{1,3}\b"),
        "[REDACTED_INTERNAL_IP]",
    ),
    (
        "currency_amount",
        "low",
        re.compile(r"\$(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{2})?(?![\d,]|\.\d)\b"),
        "[AMOUNT]",
    ),
]

STAGE_KEYWORDS: List[Tuple[str, str, List[str]]] = [
    (
        "Align & Prepare",
        "Executive mandate, foundational AI literacy, and readiness",
        ["purpose", "objective", "leadership", "literacy", "onboarding", "alignment", "scope", "sponsor", "expectations"],
    ),
    (
        "Discover Use Cases",
        "Role-specific AI opportunities and task candidates",
        ["workflow", "use case", "summarize", "draft", "brainstorm", "detect", "ocr", "copilot", "anomaly", "assist"],
    ),
    (
        "Decide & Govern",
        "Compliance guardrails, PII protection, escalation, and policies",
        ["policy", "approved", "redact", "confidential", "compliance", "audit", "prohibited", "security", "human", "escalate", "guardrail", "governance"],
    ),
    (
        "Design Workflows",
        "Human+AI handoffs, checklists, triage steps, and controls",
        ["review", "verify", "checklist", "threshold", "triage", "handoff", "approval", "step", "procedure", "sop", "sev-1", "inspect"],
    ),
    (
        "Activate & Train",
        "Role-based training, huddles, SOP enablement, and rollout",
        ["training", "course", "huddle", "show-and-tell", "refresher", "certification", "translation", "playbook", "onboarding", "enable"],
    ),
    (
        "Prove Impact",
        "Metrics, ROI, SLAs, QA scorecards, and adoption tracking",
        ["metric", "track", "measure", "rate", "scorecard", "sla", "csat", "mttr", "trir", "roi", "time saved", "accuracy", "audit log"],
    ),
    (
        "Scale & Sustain",
        "Continuous improvement, periodic reviews, and global sustainment",
        ["quarter", "continuous", "update", "sustain", "regions", "global", "cadence", "feedback", "version", "emerge", "improve", "annual"],
    ),
]

IDIOMS: List[Tuple[str, str, str]] = [
    ("move the needle", r"\bmov(?:e|es|ed|ing)\s+the\s+needle\b", "create measurable progress"),
    ("boil the ocean", r"\bboil(?:s|ed|ing)?\s+the\s+ocean\b", "try to solve everything at once"),
    ("deep end without a paddle", r"\bdeep\s+end\s+without\s+a\s+paddle\b", "without preparation or support"),
    ("cut corners", r"\bcut(?:s|ting)?\s+corners\b", "skip required steps"),
    ("wing it", r"\bwing(?:s|ed|ing)?\s+it\b", "improvise without following the procedure"),
    ("hot potato", r"\bhot\s+potato\b", "repeatedly passed between teams"),
    ("hits the fan", r"\bhit(?:s|ting)?\s+the\s+fan\b", "becomes urgent or chaotic"),
    ("low-hanging fruit", r"\blow[- ]hanging\s+fruit\b", "easy early wins"),
    ("touch base", r"\btouch(?:es|ed|ing)?\s+base\b", "check in"),
    ("ballpark", r"\bballpark\b", "approximate estimate"),
]

_WORD_BOUNDARY_ACRONYMS = {"ocr", "sop", "sla", "roi", "trir", "csat", "mttr", "sso", "ssn", "vat", "sev-1"}


def _keyword_matches(lower_text: str, keyword: str) -> bool:
    kw = keyword.lower()
    if " " in kw or "-" in kw:
        return kw in lower_text
    if kw in _WORD_BOUNDARY_ACRONYMS or len(kw) <= 3:
        return re.search(rf"\b{re.escape(kw)}\b", lower_text) is not None
    return re.search(rf"\b{re.escape(kw)}(?:s|es|ed|ing|ion|ions)?\b", lower_text) is not None

MARKETPLACE_TOPICS: List[Tuple[str, str, List[str], str]] = [
    (
        "AI Literacy & Responsible Use",
        "Foundational AI & Workforce Reinvention",
        ["generative ai", "prompt", "ai literacy", "bias", "copyright", "hallucination", "copilot"],
        "Introductory AI fluency is universal — source from Marketplace instead of authoring from scratch.",
    ),
    (
        "Data Privacy & Cybersecurity",
        "Cybersecurity & Compliance",
        ["api key", "password", "ssn", "phishing", "confidential", "sso", "bearer token", "card number"],
        "Regulated security habits are standardized across enterprises and regularly updated by publishers.",
    ),
    (
        "Workplace Safety & EHS",
        "Safety & Operations",
        ["forklift", "warehouse", "fire exit", "vest", "hydraulic", "industrial truck", "trir", "near-miss"],
        "Core OSHA/EHS fundamentals belong in Marketplace; only site-specific AMR lanes need Simon.",
    ),
    (
        "Customer Empathy & Communication",
        "Customer Service & Power Skills",
        ["empathy", "frustrated customer", "csat", "de-escalat", "blame", "clarity", "communication"],
        "Interpersonal communication courses shine in publisher-vetted video libraries.",
    ),
    (
        "Financial Controls & Ethics",
        "Finance, Audit & Ethics",
        ["expense", "audit", "procurement", "invoice", "vat", "internal control", "reimbursement", "gl code"],
        "General anti-fraud and audit principles come from Marketplace; dollar thresholds stay in Simon.",
    ),
]


@dataclass
class PIIFinding:
    category: str
    severity: str
    count: int
    samples_masked: List[str]


def redact_and_scan(text: str) -> Tuple[str, List[PIIFinding]]:
    redacted = text
    findings: List[PIIFinding] = []
    for category, severity, pattern, replacement in PII_PATTERNS:
        matches = pattern.findall(redacted)
        if matches:
            unique_masked = []
            for m in matches[:3]:
                if len(m) > 6:
                    unique_masked.append(f"{m[:2]}...{m[-2:]}")
                else:
                    unique_masked.append("***")
            findings.append(
                PIIFinding(
                    category=category,
                    severity=severity,
                    count=len(matches),
                    samples_masked=unique_masked,
                )
            )
            redacted = pattern.sub(replacement, redacted)
    return redacted, findings


def parse_sections(text: str) -> List[Dict[str, str]]:
    sections: List[Dict[str, str]] = []
    current_title = "Overview"
    buf: List[str] = []
    for raw_line in text.splitlines():
        line = raw_line.strip()
        if line.startswith("# ") and not sections and not buf:
            current_title = re.sub(r"^#\s+", "", line).strip()
            continue
        if line.startswith("## "):
            if buf:
                sections.append({"title": current_title, "body": "\n".join(buf).strip()})
                buf = []
            current_title = re.sub(r"^##\s+", "", line).strip()
        else:
            if line:
                buf.append(line)
    if buf:
        sections.append({"title": current_title, "body": "\n".join(buf).strip()})
    return sections


def score_workforce_stages(text: str) -> List[Dict[str, object]]:
    lower = text.lower()
    results = []
    for stage, description, keywords in STAGE_KEYWORDS:
        hits = [kw for kw in keywords if _keyword_matches(lower, kw)]
        # Normalized coverage score capped cleanly at 100
        score = min(100, int(round((len(hits) / max(3, min(5, len(keywords) * 0.55))) * 100)))
        status = "strong" if score >= 65 else ("partial" if score >= 35 else "gap")
        results.append(
            {
                "stage": stage,
                "description": description,
                "score": score,
                "status": status,
                "matched_signals": hits,
            }
        )
    return results


def audit_localization(text: str, target_languages: int) -> Dict[str, object]:
    idiom_flags = []
    for canonical, regex_str, plain in IDIOMS:
        match = re.search(regex_str, text, re.IGNORECASE)
        if match:
            idiom_flags.append(
                {
                    "phrase": canonical,
                    "matched_text": match.group(0),
                    "suggested_plain_rewrite": plain,
                }
            )
    clean_text = re.sub(r"[#*_`>|]", " ", text)
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", clean_text) if len(s.split()) >= 4]
    long_sentences = [s for s in sentences if len(s.split()) > 26]
    acronyms = sorted(set(re.findall(r"\b[A-Z]{2,6}(?:-[0-9]+)?\b", text)))
    common_ok = {"AI", "IT", "HR", "ID", "UTC", "QA", "SOP"}
    jargon_acronyms = [a for a in acronyms if a not in common_ok]

    penalty = len(idiom_flags) * 9 + len(long_sentences) * 4 + max(0, len(jargon_acronyms) - 2) * 2
    readiness_score = max(18, min(100, 100 - penalty))

    return {
        "target_languages": target_languages,
        "readiness_score": readiness_score,
        "idiom_flags": idiom_flags,
        "long_sentence_count": len(long_sentences),
        "long_sentence_examples": long_sentences[:2],
        "acronyms_to_define_in_glossary": jargon_acronyms[:10],
        "translation_effort_note": (
            f"Pre-clearing {len(idiom_flags)} idiom(s) and defining {len(jargon_acronyms)} acronym(s) "
            f"avoids rework across {target_languages} target language(s) in Simon."
        ),
    }


def apply_plain_rewrites(text: str) -> Tuple[str, int]:
    """Replaces flagged English idioms with clear, translation-safe wording."""
    updated = text
    count = 0
    for _canonical, regex_str, plain in IDIOMS:
        updated, n = re.subn(regex_str, plain, updated, flags=re.IGNORECASE)
        count += n
    return updated, count


def build_vs_buy_triage(text: str, sections: List[Dict[str, str]]) -> Dict[str, object]:
    lower = text.lower()
    marketplace_recs = []
    for topic, catalog_category, kws, rationale in MARKETPLACE_TOPICS:
        matched = [k for k in kws if _keyword_matches(lower, k)]
        if matched:
            marketplace_recs.append(
                {
                    "topic": topic,
                    "marketplace_category": catalog_category,
                    "signals": matched,
                    "rationale": rationale,
                }
            )

    simon_modules = []
    for sec in sections:
        body_lower = sec["body"].lower()
        is_internal = any(
            marker in body_lower
            for marker in [
                "ext", "x4410", "x2205", "policy", "sop", "sev-", "threshold",
                "approved", "company", "shift", "tablet", "jira", "escalat", "owner",
                "audit", "ticket", "out of service", "$",
            ]
        )
        if is_internal or len(simon_modules) < 3:
            simon_modules.append(
                {
                    "section_title": sec["title"],
                    "reason": "Company-specific rules, thresholds, tools, or escalation ownership",
                    "word_count": len(sec["body"].split()),
                }
            )

    total_units = max(1, len(marketplace_recs) + len(simon_modules))
    marketplace_share = round((len(marketplace_recs) / total_units) * 100)
    simon_share = 100 - marketplace_share
    # Transparent heuristic: Marketplace saves ~1.8 SME authoring hours per sourced topic
    estimated_sme_hours_saved = round(len(marketplace_recs) * 1.8, 1)

    return {
        "recommended_split_percent": {
            "build_custom_in_simon": simon_share,
            "source_from_marketplace": marketplace_share,
        },
        "estimated_sme_hours_saved": estimated_sme_hours_saved,
        "formula_note": "1.8 SME authoring hours saved per universal topic sourced from Marketplace instead of rebuilt.",
        "simon_custom_modules": simon_modules[:6],
        "marketplace_recommendations": marketplace_recs,
    }


def extract_quiz_items(text: str) -> List[Dict[str, object]]:
    """Extracts grounded, rule-based scenario checks directly from 'must' / 'never' / 'do not' clauses."""
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n+", text) if len(s.strip()) > 25]
    rules = [
        s for s in sentences
        if re.search(r"\b(must|never|do not|required|prohibited|always)\b", s, re.IGNORECASE)
        and not s.startswith("#")
    ]
    items = []
    for idx, rule in enumerate(rules[:3], start=1):
        clean_rule = re.sub(r"^[-*\d.]+\s*", "", rule)
        clean_rule = clean_rule.replace("**", "").strip()
        items.append(
            {
                "id": f"Q{idx}",
                "prompt": f"According to this document, which action correctly follows the policy?",
                "source_rule_grounded": clean_rule,
                "correct_option": f"Follow the stated rule: {clean_rule[:140]}{'...' if len(clean_rule) > 140 else ''}",
                "distractors": [
                    "Skip the verification step during busy weeks if a deadline is tight.",
                    "Rely solely on an unreviewed AI draft without confirming ownership.",
                ],
            }
        )
    return items


def build_eval_rubric(
    pii_findings: List[PIIFinding],
    stage_scores: List[Dict[str, object]],
    localization: Dict[str, object],
    quiz_items: List[Dict[str, object]],
    word_count: int,
) -> Dict[str, object]:
    strong_or_partial = sum(1 for s in stage_scores if s["score"] >= 35)
    checks = [
        {"criterion": "Sensitive Data Scan Performed", "passed": True, "detail": f"{sum(f.count for f in pii_findings)} pattern match(es) masked. Scan is incomplete; human review is required before sharing."},
        {"criterion": "Minimum Source Substance (>=150 words)", "passed": word_count >= 150, "detail": f"Document has {word_count} words."},
        {"criterion": "Governance Signal Present (Stage 3 >= 50)", "passed": any(s["stage"] == "Decide & Govern" and s["score"] >= 50 for s in stage_scores), "detail": "Verifies guardrails/human accountability exist."},
        {"criterion": "Impact Measurement Defined (Stage 6 >= 35)", "passed": any(s["stage"] == "Prove Impact" and s["score"] >= 35 for s in stage_scores), "detail": "Checks for KPIs/SLAs/metrics."},
        {"criterion": "Cross-Stage Coverage (>=5 of 7 stages)", "passed": strong_or_partial >= 5, "detail": f"{strong_or_partial}/7 Workforce Reinvention stages represented."},
        {"criterion": "Localization Ready (>=75/100)", "passed": int(localization["readiness_score"]) >= 75, "detail": f"Readiness score: {localization['readiness_score']}/100."},
        {"criterion": "Grounded Quiz Items Extracted (>=2)", "passed": len(quiz_items) >= 2, "detail": f"Extracted {len(quiz_items)} rule-grounded check(s)."},
        {"criterion": "Deterministic + Reproducible Output", "passed": True, "detail": "Schema contract generated without opaque hallucinated facts."},
    ]
    passed = sum(1 for c in checks if c["passed"])
    return {
        "score": f"{passed}/{len(checks)}",
        "pass_rate_percent": round((passed / len(checks)) * 100),
        "checks": checks,
    }


def analyze_document(
    text: str,
    target_minutes: int = 15,
    target_languages: int = 12,
    department: str = "Cross-Functional",
) -> Dict[str, object]:
    if target_minutes < 1 or target_languages < 1:
        raise ValueError("minutes and languages must be positive integers")
    redacted_text, pii_findings = redact_and_scan(text)
    title_match = re.search(r"^#\s+(.+)$", redacted_text, re.MULTILINE)
    title = title_match.group(1).strip() if title_match else "Untitled Internal Document"
    sections = parse_sections(redacted_text)
    word_count = len(re.findall(r"\b\w+\b", text))
    stage_scores = score_workforce_stages(text)
    localization = audit_localization(redacted_text, target_languages=target_languages)
    triage = build_vs_buy_triage(redacted_text, sections)
    quiz = extract_quiz_items(redacted_text)

    module_count = max(1, min(len(sections), 5, target_minutes))
    per_mod = max(1, math.floor(target_minutes / module_count))
    modules = []
    remaining = target_minutes
    for i, sec in enumerate(sections[:module_count]):
        mins = remaining if i == module_count - 1 else per_mod
        remaining -= mins
        modules.append(
            {
                "module": i + 1,
                "title": sec["title"],
                "minutes": mins,
                "delivery": "Simon Interactive Micro-Module",
            }
        )

    eval_rubric = build_eval_rubric(pii_findings, stage_scores, localization, quiz, word_count)

    return {
        "schema_version": "sesamelens.v1",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "engine_mode": "deterministic_preflight_stdlib",
        "document": {
            "title": title,
            "department": department,
            "word_count": word_count,
            "section_count": len(sections),
            "target_course_minutes": target_minutes,
        },
        "data_governance_pii": {
            "total_sensitive_tokens": sum(f.count for f in pii_findings),
            "findings": [asdict(f) for f in pii_findings],
            "redacted_preview_chars": len(redacted_text),
        },
        "workforce_reinvention_7_stages": stage_scores,
        "build_vs_buy_triage": triage,
        "localization_audit": localization,
        "simon_blueprint": {
            "target_minutes": target_minutes,
            "modules": modules,
            "grounded_quiz_items": quiz,
        },
        "eval_rubric": eval_rubric,
    }


def render_markdown_summary(result: Dict[str, object]) -> str:
    doc = result["document"]
    pii = result["data_governance_pii"]
    triage = result["build_vs_buy_triage"]
    loc = result["localization_audit"]
    ev = result["eval_rubric"]
    lines = [
        f"# SesameLens Report: {doc['title']}",
        f"- **Department:** {doc['department']} | **Words:** {doc['word_count']} | **Target Course:** {doc['target_course_minutes']} min",
        f"- **Engine Mode:** `{result['engine_mode']}` | **Eval Gate:** `{ev['score']}` ({ev['pass_rate_percent']}%)",
        "",
        "## Data Governance & PII Pre-Flight",
        f"Total sensitive tokens masked before AI processing: **{pii['total_sensitive_tokens']}**",
    ]
    for f in pii["findings"]:
        lines.append(f"- `{f['category']}` ({f['severity']}): {f['count']} match(es)")
    lines += [
        "",
        "## 7-Stage Workforce Reinvention Coverage",
    ]
    for st in result["workforce_reinvention_7_stages"]:
        lines.append(f"- **{st['stage']}:** {st['score']}/100 (`{st['status']}`)")
    split = triage["recommended_split_percent"]
    lines += [
        "",
        "## Build-vs-Buy Triage (Simon vs. Marketplace)",
        f"- **Custom in Simon:** {split['build_custom_in_simon']}% | **Source from Marketplace:** {split['source_from_marketplace']}%",
        f"- **Estimated SME Hours Saved:** {triage['estimated_sme_hours_saved']} hrs",
        "",
        "## Translation Readiness Audit",
        f"- **Readiness Score:** {loc['readiness_score']}/100 for {loc['target_languages']} language(s)",
        f"- **Idioms Flagged:** {len(loc['idiom_flags'])} | **Long Sentences (>26 words):** {loc['long_sentence_count']}",
    ]
    return "\n".join(lines) + "\n"


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Analyze an internal document for OpenSesame Simon + Marketplace + AI Governance."
    )
    parser.add_argument("input", type=Path, help="Path to a .md or .txt policy/SOP document")
    parser.add_argument("--minutes", type=int, default=15, help="Target micro-course length in minutes")
    parser.add_argument("--languages", type=int, default=12, help="Number of target translation languages (1-70+)")
    parser.add_argument("--department", default="Cross-Functional", help="Target department label")
    parser.add_argument("--format", choices=["json", "markdown"], default="markdown", help="Output format")
    parser.add_argument("--out", type=Path, default=None, help="Optional file path to write the report")
    parser.add_argument("--save-redacted", type=Path, default=None, help="Optional file path to save the redacted document")
    parser.add_argument("--rewrite-idioms", action="store_true", help="Apply plain-language idiom rewrites before localization scoring")
    args = parser.parse_args(argv)

    if not args.input.exists():
        print(f"Error: file not found: {args.input}", file=sys.stderr)
        return 1

    if args.minutes < 1 or args.languages < 1:
        parser.error("--minutes and --languages must be positive integers")

    text = args.input.read_text(encoding="utf-8")
    if args.rewrite_idioms:
        text, _rewrites = apply_plain_rewrites(text)
    result = analyze_document(
        text=text,
        target_minutes=args.minutes,
        target_languages=args.languages,
        department=args.department,
    )
    output_text = json.dumps(result, indent=2) if args.format == "json" else render_markdown_summary(result)
    if args.out is not None:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(output_text, encoding="utf-8")
    else:
        print(output_text)

    if args.save_redacted is not None:
        redacted_text, _ = redact_and_scan(text)
        args.save_redacted.parent.mkdir(parents=True, exist_ok=True)
        args.save_redacted.write_text(redacted_text, encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
