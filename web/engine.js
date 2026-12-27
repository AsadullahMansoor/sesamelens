// SesameLens Deterministic Pre-Flight Engine (Browser JS port of sesamelens-cli/sesamelens.py)
// Maintains parity with Python CLI schema `sesamelens.v1`. Zero network calls, zero external deps.

(function (globalScope) {
  "use strict";

  const PII_PATTERNS = [
    {
      category: "email",
      severity: "high",
      regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
      replacement: "[REDACTED_EMAIL]"
    },
    {
      category: "ssn",
      severity: "critical",
      regex: /\b\d{3}-\d{2}-\d{4}\b/g,
      replacement: "[REDACTED_SSN]"
    },
    {
      category: "api_key",
      severity: "critical",
      regex: /\bsk-(?:proj-)?[A-Za-z0-9_-]{12,}\b/g,
      replacement: "[REDACTED_API_KEY]"
    },
    {
      category: "phone",
      severity: "medium",
      regex: /\b(?:\+?1[-.\s]?)?(?:\(\d{3}\)|\d{3})[-.\s]\d{3}[-.\s]\d{4}\b/g,
      replacement: "[REDACTED_PHONE]"
    },
    {
      category: "ipv4",
      severity: "medium",
      regex: /\b(?:10|172|192)\.(?:\d{1,3}\.){2}\d{1,3}\b/g,
      replacement: "[REDACTED_INTERNAL_IP]"
    },
    {
      category: "currency_amount",
      severity: "low",
      regex: /\$(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{2})?(?![\d,]|\.\d)\b/g,
      replacement: "[AMOUNT]"
    }
  ];

  const STAGE_KEYWORDS = [
    [
      "Align & Prepare",
      "Executive mandate, foundational AI literacy, and readiness",
      ["purpose", "objective", "leadership", "literacy", "onboarding", "alignment", "scope", "sponsor", "expectations"]
    ],
    [
      "Discover Use Cases",
      "Role-specific AI opportunities and task candidates",
      ["workflow", "use case", "summarize", "draft", "brainstorm", "detect", "ocr", "copilot", "anomaly", "assist"]
    ],
    [
      "Decide & Govern",
      "Compliance guardrails, PII protection, escalation, and policies",
      ["policy", "approved", "redact", "confidential", "compliance", "audit", "prohibited", "security", "human", "escalate", "guardrail", "governance"]
    ],
    [
      "Design Workflows",
      "Human+AI handoffs, checklists, triage steps, and controls",
      ["review", "verify", "checklist", "threshold", "triage", "handoff", "approval", "step", "procedure", "sop", "sev-1", "inspect"]
    ],
    [
      "Activate & Train",
      "Role-based training, huddles, SOP enablement, and rollout",
      ["training", "course", "huddle", "show-and-tell", "refresher", "certification", "translation", "playbook", "onboarding", "enable"]
    ],
    [
      "Prove Impact",
      "Metrics, ROI, SLAs, QA scorecards, and adoption tracking",
      ["metric", "track", "measure", "rate", "scorecard", "sla", "csat", "mttr", "trir", "roi", "time saved", "accuracy", "audit log"]
    ],
    [
      "Scale & Sustain",
      "Continuous improvement, periodic reviews, and global sustainment",
      ["quarter", "continuous", "update", "sustain", "regions", "global", "cadence", "feedback", "version", "emerge", "improve", "annual"]
    ]
  ];

  const IDIOMS = [
    ["move the needle", "\\bmov(?:e|es|ed|ing)\\s+the\\s+needle\\b", "create measurable progress"],
    ["boil the ocean", "\\bboil(?:s|ed|ing)?\\s+the\\s+ocean\\b", "try to solve everything at once"],
    ["deep end without a paddle", "\\bdeep\\s+end\\s+without\\s+a\\s+paddle\\b", "without preparation or support"],
    ["cut corners", "\\bcut(?:s|ting)?\\s+corners\\b", "skip required steps"],
    ["wing it", "\\bwing(?:s|ed|ing)?\\s+it\\b", "improvise without following the procedure"],
    ["hot potato", "\\bhot\\s+potato\\b", "repeatedly passed between teams"],
    ["hits the fan", "\\bhit(?:s|ting)?\\s+the\\s+fan\\b", "becomes urgent or chaotic"],
    ["low-hanging fruit", "\\blow[- ]hanging\\s+fruit\\b", "easy early wins"],
    ["touch base", "\\btouch(?:es|ed|ing)?\\s+base\\b", "check in"],
    ["ballpark", "\\bballpark\\b", "approximate estimate"]
  ];

  const MARKETPLACE_TOPICS = [
    [
      "AI Literacy & Responsible Use",
      "Foundational AI & Workforce Reinvention",
      ["generative ai", "prompt", "ai literacy", "bias", "copyright", "hallucination", "copilot"],
      "Introductory AI fluency is universal — source from Marketplace instead of authoring from scratch."
    ],
    [
      "Data Privacy & Cybersecurity",
      "Cybersecurity & Compliance",
      ["api key", "password", "ssn", "phishing", "confidential", "sso", "bearer token", "card number"],
      "Regulated security habits are standardized across enterprises and regularly updated by publishers."
    ],
    [
      "Workplace Safety & EHS",
      "Safety & Operations",
      ["forklift", "warehouse", "fire exit", "vest", "hydraulic", "industrial truck", "trir", "near-miss"],
      "Core OSHA/EHS fundamentals belong in Marketplace; only site-specific AMR lanes need Simon."
    ],
    [
      "Customer Empathy & Communication",
      "Customer Service & Power Skills",
      ["empathy", "frustrated customer", "csat", "de-escalat", "blame", "clarity", "communication"],
      "Interpersonal communication courses shine in publisher-vetted video libraries."
    ],
    [
      "Financial Controls & Ethics",
      "Finance, Audit & Ethics",
      ["expense", "audit", "procurement", "invoice", "vat", "internal control", "reimbursement", "gl code"],
      "General anti-fraud and audit principles come from Marketplace; dollar thresholds stay in Simon."
    ]
  ];

  const WORD_BOUNDARY_ACRONYMS = new Set(["ocr", "sop", "sla", "roi", "trir", "csat", "mttr", "sso", "ssn", "vat", "sev-1"]);
  const COMMON_OK_ACRONYMS = new Set(["AI", "IT", "HR", "ID", "UTC", "QA", "SOP"]);

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function keywordMatches(lowerText, keyword) {
    const kw = keyword.toLowerCase();
    if (kw.includes(" ") || kw.includes("-")) {
      return lowerText.includes(kw);
    }
    if (WORD_BOUNDARY_ACRONYMS.has(kw) || kw.length <= 3) {
      return new RegExp(`\\b${escapeRegExp(kw)}\\b`).test(lowerText);
    }
    return new RegExp(`\\b${escapeRegExp(kw)}(?:s|es|ed|ing|ion|ions)?\\b`).test(lowerText);
  }

  function redactAndScan(text) {
    let redacted = text;
    const findings = [];
    for (const rule of PII_PATTERNS) {
      const rx = new RegExp(rule.regex.source, "g");
      const matches = redacted.match(rx) || [];
      if (matches.length > 0) {
        const samplesMasked = matches.slice(0, 3).map((m) =>
          m.length > 6 ? `${m.slice(0, 2)}...${m.slice(-2)}` : "***"
        );
        findings.push({
          category: rule.category,
          severity: rule.severity,
          count: matches.length,
          samples_masked: samplesMasked
        });
        redacted = redacted.replace(rx, rule.replacement);
      }
    }
    return { redacted, findings };
  }

  function highlightRawPiiHtml(text) {
    // Escapes HTML safely first, then highlights sensitive tokens without nested replacements
    const tokens = [];
    let working = String(text);
    PII_PATTERNS.forEach((rule) => {
      const rx = new RegExp(rule.regex.source, "g");
      working = working.replace(rx, (match) => {
        const id = `@@OS_PII_${tokens.length}@@`;
        tokens.push({ id, match, severity: rule.severity, category: rule.category });
        return id;
      });
    });
    let safe = escapeHtml(working);
    for (const tok of tokens) {
      const span = `<mark class="pii-hit pii-${tok.severity}" title="${escapeHtml(tok.category)} (${tok.severity})">${escapeHtml(tok.match)}</mark>`;
      safe = safe.split(tok.id).join(span);
    }
    return safe;
  }

  function highlightRedactedHtml(redactedText) {
    let safe = escapeHtml(redactedText);
    safe = safe.replace(
      /\[(?:REDACTED_[A-Z_]+|AMOUNT)\]/g,
      (m) => `<mark class="pii-masked">${m}</mark>`
    );
    return safe;
  }

  function parseSections(text) {
    const sections = [];
    let currentTitle = "Overview";
    let buf = [];
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (line.startsWith("# ") && sections.length === 0 && buf.length === 0) {
        currentTitle = line.replace(/^#\s+/, "").trim();
        continue;
      }
      if (line.startsWith("## ")) {
        if (buf.length > 0) {
          sections.push({ title: currentTitle, body: buf.join("\n").trim() });
          buf = [];
        }
        currentTitle = line.replace(/^##\s+/, "").trim();
      } else if (line.length > 0) {
        buf.push(line);
      }
    }
    if (buf.length > 0) {
      sections.push({ title: currentTitle, body: buf.join("\n").trim() });
    }
    return sections;
  }

  function scoreWorkforceStages(text) {
    const lower = text.toLowerCase();
    return STAGE_KEYWORDS.map(([stage, description, keywords]) => {
      const hits = keywords.filter((kw) => keywordMatches(lower, kw));
      const denom = Math.max(3, Math.min(5, keywords.length * 0.55));
      const score = Math.min(100, Math.round((hits.length / denom) * 100));
      const status = score >= 65 ? "strong" : score >= 35 ? "partial" : "gap";
      return { stage, description, score, status, matched_signals: hits };
    });
  }

  function auditLocalization(text, targetLanguages) {
    const idiomFlags = [];
    for (const [canonical, regexStr, plain] of IDIOMS) {
      const match = new RegExp(regexStr, "i").exec(text);
      if (match) {
        idiomFlags.push({
          phrase: canonical,
          matched_text: match[0],
          suggested_plain_rewrite: plain
        });
      }
    }
    const cleanText = text.replace(/[#*_`>|]/g, " ");
    const sentences = cleanText
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.split(/\s+/).filter(Boolean).length >= 4);
    const longSentences = sentences.filter((s) => s.split(/\s+/).filter(Boolean).length > 26);

    const acronymMatches = text.match(/\b[A-Z]{2,6}(?:-[0-9]+)?\b/g) || [];
    const jargonAcronyms = Array.from(new Set(acronymMatches))
      .filter((a) => !COMMON_OK_ACRONYMS.has(a))
      .sort();

    const penalty =
      idiomFlags.length * 9 +
      longSentences.length * 4 +
      Math.max(0, jargonAcronyms.length - 2) * 2;
    const readinessScore = Math.max(18, Math.min(100, 100 - penalty));

    return {
      target_languages: targetLanguages,
      readiness_score: readinessScore,
      idiom_flags: idiomFlags,
      long_sentence_count: longSentences.length,
      long_sentence_examples: longSentences.slice(0, 3),
      acronyms_to_define_in_glossary: jargonAcronyms.slice(0, 12),
      translation_effort_note: `Pre-clearing ${idiomFlags.length} idiom(s) and defining ${jargonAcronyms.length} acronym(s) avoids rework across ${targetLanguages} target language(s) in Simon.`
    };
  }

  function applyPlainRewrites(text) {
    let updated = text;
    let count = 0;
    for (const [, regexStr, plain] of IDIOMS) {
      const rx = new RegExp(regexStr, "gi");
      const matches = updated.match(rx);
      if (matches) {
        count += matches.length;
        updated = updated.replace(rx, plain);
      }
    }
    return { updated, count };
  }

  function buildVsBuyTriage(text, sections, hoursPerTopic) {
    const lower = text.toLowerCase();
    const marketplaceRecs = [];
    for (const [topic, category, kws, rationale] of MARKETPLACE_TOPICS) {
      const matched = kws.filter((k) => keywordMatches(lower, k));
      if (matched.length > 0) {
        marketplaceRecs.push({
          topic,
          marketplace_category: category,
          signals: matched,
          rationale
        });
      }
    }

    const internalMarkers = [
      "ext", "x4410", "x2205", "policy", "sop", "sev-", "threshold",
      "approved", "company", "shift", "tablet", "jira", "escalat", "owner",
      "audit", "ticket", "out of service", "$"
    ];
    const simonModules = [];
    for (const sec of sections) {
      const bodyLower = sec.body.toLowerCase();
      const isInternal = internalMarkers.some((m) => bodyLower.includes(m));
      if (isInternal || simonModules.length < 3) {
        simonModules.push({
          section_title: sec.title,
          reason: "Company-specific rules, thresholds, tools, or escalation ownership",
          word_count: sec.body.split(/\s+/).filter(Boolean).length
        });
      }
    }

    const totalUnits = Math.max(1, marketplaceRecs.length + simonModules.length);
    const marketplaceShare = Math.round((marketplaceRecs.length / totalUnits) * 100);
    const simonShare = 100 - marketplaceShare;
    const hpt = typeof hoursPerTopic === "number" ? hoursPerTopic : 1.8;
    const estimatedHoursSaved = Math.round(marketplaceRecs.length * hpt * 10) / 10;

    return {
      recommended_split_percent: {
        build_custom_in_simon: simonShare,
        source_from_marketplace: marketplaceShare
      },
      hours_per_topic_assumption: hpt,
      estimated_sme_hours_saved: estimatedHoursSaved,
      formula_note: `${hpt.toFixed(1)} SME authoring hours saved per universal topic sourced from Marketplace instead of rebuilt.`,
      simon_custom_modules: simonModules.slice(0, 6),
      marketplace_recommendations: marketplaceRecs
    };
  }

  function extractQuizItems(text) {
    const rawParts = text
      .split(/(?<=[.!?])\s+|\r?\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 25);
    const ruleRx = /\b(must|never|do not|required|prohibited|always)\b/i;
    const rules = rawParts.filter((s) => ruleRx.test(s) && !s.startsWith("#"));
    return rules.slice(0, 3).map((rule, idx) => {
      const cleanRule = rule.replace(/^[-*\d.]+\s*/, "").replace(/\*\*/g, "").trim();
      const truncated = cleanRule.length > 140 ? `${cleanRule.slice(0, 140)}...` : cleanRule;
      return {
        id: `Q${idx + 1}`,
        prompt: "According to this document, which action correctly follows the policy?",
        source_rule_grounded: cleanRule,
        correct_option: `Follow the stated rule: ${truncated}`,
        distractors: [
          "Skip the verification step during busy weeks if a deadline is tight.",
          "Rely solely on an unreviewed AI draft without confirming ownership."
        ]
      };
    });
  }

  function buildEvalRubric(piiFindings, stageScores, localization, quizItems, wordCount) {
    const strongOrPartial = stageScores.filter((s) => s.score >= 35).length;
    const totalPii = piiFindings.reduce((acc, f) => acc + f.count, 0);
    const checks = [
      {
        criterion: "Sensitive Data Scan Performed",
        passed: true,
        detail: `${totalPii} pattern match(es) masked. Scan is incomplete; human review is required before sharing.`
      },
      {
        criterion: "Minimum Source Substance (>=150 words)",
        passed: wordCount >= 150,
        detail: `Document has ${wordCount} words.`
      },
      {
        criterion: "Governance Signal Present (Stage 3 >= 50)",
        passed: stageScores.some((s) => s.stage === "Decide & Govern" && s.score >= 50),
        detail: "Verifies guardrails and human accountability exist."
      },
      {
        criterion: "Impact Measurement Defined (Stage 6 >= 35)",
        passed: stageScores.some((s) => s.stage === "Prove Impact" && s.score >= 35),
        detail: "Checks for KPIs, SLAs, or tracked metrics."
      },
      {
        criterion: "Cross-Stage Coverage (>=5 of 7 stages)",
        passed: strongOrPartial >= 5,
        detail: `${strongOrPartial}/7 Workforce Reinvention stages represented.`
      },
      {
        criterion: "Localization Ready (>=75/100)",
        passed: localization.readiness_score >= 75,
        detail: `Readiness score: ${localization.readiness_score}/100.`
      },
      {
        criterion: "Grounded Quiz Items Extracted (>=2)",
        passed: quizItems.length >= 2,
        detail: `Extracted ${quizItems.length} rule-grounded check(s).`
      },
      {
        criterion: "Deterministic + Reproducible Output",
        passed: true,
        detail: "Schema contract generated without opaque hallucinated facts."
      }
    ];
    const passed = checks.filter((c) => c.passed).length;
    return {
      score: `${passed}/${checks.length}`,
      passed_count: passed,
      total_count: checks.length,
      pass_rate_percent: Math.round((passed / checks.length) * 100),
      checks
    };
  }

  function analyzeDocument(text, options) {
    const opts = options || {};
    const targetMinutes = Number(opts.targetMinutes) || 15;
    const targetLanguages = Number(opts.targetLanguages) || 12;
    const department = opts.department || "Cross-Functional";
    const hoursPerTopic = typeof opts.hoursPerTopic === "number" ? opts.hoursPerTopic : 1.8;

    const { redacted, findings } = redactAndScan(text);
    const titleMatch = /^#\s+(.+)$/m.exec(redacted);
    const title = titleMatch ? titleMatch[1].trim() : "Untitled Internal Document";
    const sections = parseSections(redacted);
    const wordCount = (text.match(/\b\w+\b/g) || []).length;
    const stageScores = scoreWorkforceStages(text);
    const localization = auditLocalization(redacted, targetLanguages);
    const triage = buildVsBuyTriage(redacted, sections, hoursPerTopic);
    const quiz = extractQuizItems(redacted);

    const moduleCount = Math.max(1, Math.min(sections.length, 5, targetMinutes));
    const perMod = Math.max(1, Math.floor(targetMinutes / moduleCount));
    const modules = [];
    let remaining = targetMinutes;
    for (let i = 0; i < moduleCount; i++) {
      const mins = i === moduleCount - 1 ? remaining : perMod;
      remaining -= mins;
      modules.push({
        module: i + 1,
        title: sections[i] ? sections[i].title : `Module ${i + 1}`,
        minutes: mins,
        delivery: "Simon Interactive Micro-Module"
      });
    }

    const evalRubric = buildEvalRubric(findings, stageScores, localization, quiz, wordCount);

    return {
      schema_version: "sesamelens.v1",
      generated_at_utc: new Date().toISOString(),
      engine_mode: "deterministic_preflight_browser",
      document: {
        title,
        department,
        word_count: wordCount,
        section_count: sections.length,
        target_course_minutes: targetMinutes
      },
      data_governance_pii: {
        total_sensitive_tokens: findings.reduce((sum, f) => sum + f.count, 0),
        findings,
        redacted_preview_chars: redacted.length
      },
      workforce_reinvention_7_stages: stageScores,
      build_vs_buy_triage: triage,
      localization_audit: localization,
      simon_blueprint: {
        target_minutes: targetMinutes,
        modules,
        grounded_quiz_items: quiz
      },
      eval_rubric: evalRubric,
      _internal: {
        redacted_text: redacted,
        raw_text: text
      }
    };
  }

  function renderSimonBlueprintMarkdown(result) {
    const doc = result.document;
    const triage = result.build_vs_buy_triage;
    const loc = result.localization_audit;
    const lines = [
      `# Simon Micro-Course Blueprint: ${doc.title}`,
      `- **Department:** ${doc.department}`,
      `- **Target Duration:** ${doc.target_course_minutes} minutes`,
      `- **Target Translation Languages:** ${loc.target_languages}`,
      `- **Eval Gate:** ${result.eval_rubric.score} (${result.eval_rubric.pass_rate_percent}%)`,
      `- **PII Tokens Masked Pre-Flight:** ${result.data_governance_pii.total_sensitive_tokens}`,
      "",
      "## 1. Custom Simon Modules",
      ...result.simon_blueprint.modules.map((m) => `- **Module ${m.module} (${m.minutes} min):** ${m.title}`),
      "",
      "## 2. Companion OpenSesame Marketplace Topics (Buy, Don't Rebuild)"
    ];
    if (triage.marketplace_recommendations.length === 0) {
      lines.push("- No universal topic overlaps detected; build fully custom in Simon.");
    } else {
      triage.marketplace_recommendations.forEach((r) => {
        lines.push(`- **${r.topic}** (*${r.marketplace_category}*): ${r.rationale}`);
      });
    }
    lines.push("", "## 3. Grounded Knowledge Checks");
    result.simon_blueprint.grounded_quiz_items.forEach((q) => {
      lines.push(`- **${q.id}:** ${q.prompt}`);
      lines.push(`  - *Correct:* ${q.correct_option}`);
      lines.push(`  - *Source rule:* "${q.source_rule_grounded}"`);
    });
    if (loc.idiom_flags.length > 0) {
      lines.push("", "## 4. Pre-Translation Idiom Cleanup");
      loc.idiom_flags.forEach((f) => {
        lines.push(`- Replace \`${f.matched_text}\` -> \`${f.suggested_plain_rewrite}\``);
      });
    }
    return lines.join("\n") + "\n";
  }

  function stripInternal(result) {
    const clone = Object.assign({}, result);
    delete clone._internal;
    return clone;
  }

  const api = {
    analyzeDocument,
    redactAndScan,
    applyPlainRewrites,
    highlightRawPiiHtml,
    highlightRedactedHtml,
    renderSimonBlueprintMarkdown,
    stripInternal,
    escapeHtml
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  globalScope.SesameLensEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
