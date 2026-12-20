// OpenSesame AI Intern Creative Project — Data Bundle (no fetch/CORS required)
// Works cleanly from file://, GitHub Pages, Netlify Drop, or any static host.

window.OS_PROJECT_DATA = {
  defaultProfile: {
    isDraft: true,
    name: "[Your Name]",
    headline: "Aspiring AI & Data Ops Intern",
    school: "[Your University / Program & Grad Year]",
    location: "[Your City, State / Remote-Ready]",
    term: "Summer Internship",
    email: "you@example.com",
    linkedin: "https://linkedin.com/in/your-handle",
    github: "https://github.com/your-handle",
    q1Summary:
      "I want to build practical, trustworthy AI workflows that actually help real teams do better work — not just impressive demos that sit on a shelf. OpenSesame's AI and Data Ops (Workforce Reinvention) team sits right at the intersection I care about most: pairing clean data pipelines, governance, and everyday AI tools like Claude with human-centered learning across 65,000+ Marketplace courses and Simon.",
    q1NextStep:
      "Over the next 3–5 years, I aim to grow into an Applied AI / Data Ops Engineer focused on enterprise AI adoption, evaluation frameworks, and human-in-the-loop tooling — taking what I learn helping OpenSesame scale internally and helping customers reinvent their workforces responsibly.",
    q2StrengthTitle: "Turning messy ambiguity into testable, repeatable systems",
    q2StarS:
      "[Replace with a real situation: e.g., a class project, campus org, or prior job where a workflow was messy, manual, or slow and people kept getting inconsistent results.]",
    q2StarT:
      "[Replace with your task: e.g., I needed to standardize inputs and automate the repetitive steps without breaking trust or skipping review checks.]",
    q2StarA:
      "[Replace with what you built/did: e.g., mapped the process, cleaned the data schema, wrote a lightweight script/automation with clear guardrails, and documented it so teammates could reuse it.]",
    q2StarR:
      "[Replace with your measurable result: e.g., cut manual turnaround time by X%, caught Y errors early, and onboarded Z teammates onto the new workflow.]",
    q3Motivation:
      "Before putting an internal policy or SOP into an AI course builder like Simon, teams need clean, redacted, translation-ready inputs — and they should not rebuild universal training that already lives in OpenSesame's 65,000+ course Marketplace. I built SesameLens (a working Python CLI + zero-dependency browser workbench) to solve that exact pre-flight gap."
  },

  sampleDocs: {
    "ai-policy": {
      id: "ai-policy",
      label: "AI Acceptable Use Policy",
      fileName: "ai-acceptable-use-policy.md",
      department: "Legal & IT",
      minutes: 15,
      languages: 70,
      tagline: "High PII risk + 3 English idioms + strong 7-stage baseline",
      content: `# Enterprise Generative AI Acceptable Use Policy
**Document ID:** POL-IT-2026-04 | **Owner:** Legal & IT Security | **Review Cadence:** Quarterly

## 1. Purpose and Executive Alignment
This policy establishes clear expectations for how employees use generative AI tools to improve productivity while protecting company data, customer trust, and intellectual property. Leadership sponsors AI adoption across all departments, and every employee is expected to complete foundational AI literacy training within 30 days of onboarding.

## 2. Approved Tools and Data Classification
Employees may only use company-approved AI workspaces with single sign-on enabled. Do not paste confidential customer records, passwords, API keys, payment card numbers, or regulated personal data into unapproved public chatbots. For example, never submit strings like SSN 123-45-6789, personal tokens like sk-proj-9f8a7b6c5d4e3f2a1b0c9d8e, or customer emails such as maria.gomez@acme-client.com into external consumer tools.

## 3. Human-in-the-Loop Governance and Review Rules
AI accelerates drafting, summarizing, and brainstorming, but humans stay accountable for every external output. Every customer-facing email, contract clause, financial forecast, or hiring recommendation generated with AI assistance must be reviewed and approved by a qualified team member before release. Escalate uncertain copyright, bias, or compliance questions to legal-review@northstar-ops.example or extension x4410 (or call 503-555-0194 during business hours).

## 4. Practical Role-Based Workflows
- **Customer Support:** Use approved AI to summarize ticket threads and propose draft replies; verify policy accuracy before sending.
- **Marketing:** Generate campaign angle options and first-draft outlines; human editors check brand voice, factual claims, and accessibility.
- **Engineering:** Use code assistants for boilerplate, unit test ideas, and refactoring drafts; mandatory peer review and automated security scans remain required.
- **HR & Recruiting:** Brainstorm interview rubric criteria and job description clarity; never allow automated scoring to reject candidates without human judgment.

## 5. Rollout Note and Culture Change
We should move the needle quickly without boiling the ocean or throwing employees into the deep end without a paddle. Managers should hold weekly 15-minute AI show-and-tell huddles so teams share working prompts, flag edge cases, and build shared confidence across global offices. Note that documents containing internal server references such as 10.24.18.92 or unredacted billing totals like $48,500.00 must be anonymized prior to prompt testing.

## 6. Measuring Adoption and Continuous Improvement
Track quarterly AI literacy completion rates, policy exception incidents, verified time saved per workflow, and employee confidence survey scores. Review audit logs every quarter and update acceptable-use guidance as new models and regulations emerge.`
    },
    "warehouse-sop": {
      id: "warehouse-sop",
      label: "Warehouse Forklift & AMR SOP",
      fileName: "warehouse-safety-sop.md",
      department: "Global EHS & Ops",
      minutes: 20,
      languages: 35,
      tagline: "Reveals governance gap + 86% custom Simon routing",
      content: `# Global Warehouse Forklift & Autonomous Robotics Safety SOP
**Document ID:** SOP-OPS-118 | **Owner:** Global EHS & Fulfillment Operations | **Version:** 3.2

## 1. Scope and Safety Principle
This standard operating procedure applies to all warehouse associates, forklift operators, robotics technicians, and site supervisors across North America, Europe, Latin America, and APAC fulfillment hubs. No productivity target justifies skipping a safety check. Every operator must hold an active certification before operating powered industrial trucks or entering autonomous mobile robot (AMR) lanes.

## 2. Pre-Shift Inspection Procedure
1. Complete the digital pre-shift inspection checklist before turning the key or unlocking the vehicle badge reader.
2. Inspect forks, mast chains, hydraulic hoses, tires, horn, headlights, backup alarm, and seat belt mechanism.
3. Verify battery charge level is above 20% and confirm emergency stop buttons click cleanly and release smoothly.
4. Report any leak, crack, or malfunction immediately by tagging the equipment OUT OF SERVICE and notifying the shift lead at ehs-dispatch@globallogistics.example or calling 503-555-0148.

## 3. Sharing Aisles with Autonomous Mobile Robots (AMRs)
When AMRs enter pedestrian cross-aisles, stay behind the painted amber stop line until the beacon turns steady green. Do not step over moving sensor zones or place cardboard cartons on lidar reflectors. Always assume the robot cannot predict sudden lateral movement from distracted pedestrians carrying tall loads.

## 4. Hazard Escalation and AI Vision Alerts
Our warehouse pilot uses AI camera alerts to detect blocked fire exits, tipped pallets, and missing high-visibility vests in real time. Alerts assist supervisors but do not replace physical walkthroughs. When an automated alert triggers, a certified floor lead must inspect the aisle within 5 minutes, resolve the obstruction, and confirm resolution in the safety tablet so false-positive patterns can be labeled and reduced.

## 5. Shift Handover and Continuous Training
Operators should not cut corners during peak season or wing it when crossing an unfamiliar dock zone. Supervisors conduct a 5-minute safety huddle at the start of every shift covering active maintenance areas, weather impacts at loading bays, and recent near-miss learnings. Update regional translations within 10 business days whenever equipment layouts change.

## 6. Key Safety Metrics
Facilities track recordable incident rate (TRIR), near-miss reporting rate, pre-shift checklist completion percentage, AMR alert response time, and false-positive alert rate to sustain continuous safety improvement across all regions.`
    },
    "cx-playbook": {
      id: "cx-playbook",
      label: "CX Tier-2 AI Copilot Playbook",
      fileName: "cx-escalation-playbook.md",
      department: "Customer Success",
      minutes: 15,
      languages: 18,
      tagline: "Long sentences + empathy/AI copilot workflow",
      content: `# Customer Support Tier-2 Escalation & AI Copilot Playbook
**Document ID:** PB-CX-204 | **Owner:** Customer Experience Operations | **Last Updated:** October 2026

## 1. Objective
This playbook defines how Tier-2 Support Specialists diagnose complex enterprise LMS integration issues, collaborate with Engineering, and responsibly use our internal AI ticket-summarization copilot to reduce resolution time without compromising empathy or accuracy.

## 2. Triage Severity Definitions
- **SEV-1 (Critical):** Full login outage, broken SSO across an entire customer tenant, or active data-exposure risk. Acknowledge within 15 minutes and page on-call engineering immediately.
- **SEV-2 (High):** Course launch failure affecting a cohort, SCORM/AICC completion sync failing for multiple learners, or translation export errors blocking a scheduled launch. Respond within 1 hour.
- **SEV-3 (Normal):** Single-learner reporting discrepancy, cosmetic UI glitch, or how-to configuration inquiry. Respond within 4 business hours.

## 3. Responsible AI Copilot Workflow
Use the AI copilot to condense long 30-message email threads into a 5-bullet timeline, highlight customer sentiment shifts, and retrieve matching knowledge-base articles. Before pasting logs into any diagnostic prompt, scrub customer email addresses (e.g., admin@customer-org.com), bearer tokens, session IDs, and employee phone numbers like 415-555-0172. Never let the copilot send an unreviewed reply to a frustrated customer or promise custom engineering timelines.

## 4. Communication & Empathy Standards
Lead with clarity and ownership: acknowledge the learner impact, state the current hypothesis without blaming the customer's LMS, share the next concrete update timestamp, and avoid hiding behind jargon when explaining root causes. If a ticket turns into a hot potato across teams, the Tier-2 owner remains the single point of contact until the customer confirms resolution.

## 5. Escalation Handoff Packet
Every Jira escalation to Core Engineering must include: tenant ID (masked where sensitive), exact timestamps in UTC, reproduction steps, anonymized network log snippet, and business impact (number of affected learners and upcoming compliance deadline). Contact escalation-desk@support-ops.example for cross-timezone SEV-1 coverage.

## 6. Measuring Quality and Impact
Team leads review weekly QA scorecards covering first-response SLA adherence, reopen rate, AI summary accuracy (human edit distance), customer satisfaction (CSAT), and median time to resolution (MTTR). Top-performing resolution patterns feed back into quarterly knowledge-base updates and new-hire onboarding scenarios.`
    },
    "finance-policy": {
      id: "finance-policy",
      label: "Finance Expense & AI Policy",
      fileName: "finance-expense-ai-policy.md",
      department: "Finance & FP&A",
      minutes: 12,
      languages: 12,
      tagline: "Dollar thresholds + human-in-the-loop audit checks",
      content: `# Finance Expense Approval & AI Copilot Policy
**Document ID:** POL-FIN-09 | **Owner:** Corporate Controller & FP&A | **Effective:** Q1 2027

## 1. Purpose
This policy explains how employees submit travel, software, and training expenses, how approvers validate compliance, and how Finance uses AI-assisted anomaly detection to speed up reimbursements while preserving strict internal controls.

## 2. Approval Thresholds and Controls
- Expenses under $250.00 with an itemized receipt auto-route to the employee's direct manager.
- Expenses between $250.00 and $2,500.00 require direct manager approval plus cost-center verification.
- Software or SaaS subscriptions over $2,500.00 require IT Security review, Procurement sign-off, and FP&A budget approval before purchase—no exceptions, even if a vendor offers a limited-time discount.
- Split invoices designed to sidestep approval tiers are prohibited and flagged for audit review.

## 3. AI-Assisted Receipt & Policy Checks
Our expense workflow uses AI OCR and anomaly rules to extract merchant, date, tax, and line items, and flag duplicate receipts, missing attendee lists, or out-of-policy categories. AI flags indicate items for human review; the system never automatically denies an employee reimbursement without a Finance analyst verifying the receipt and context. Do not upload raw corporate card images showing full 16-digit card numbers, bank routing numbers, or personal home addresses to unapproved third-party apps.

## 4. Audit Readiness & Escalation
Keep original digital receipts legible for 7 years. Questions regarding VAT recovery, international per diems, or contractor invoices go to ap-help@finance-team.example or extension x2205. Remember, when quarterly close hits the fan, sticking to clean memo fields and proper GL codes saves everyone days of detective work.

## 5. Exception Handling
Document genuine business exceptions with a brief justification signed by a VP before reimbursement. Repeated late submissions (>45 days) may require a manager check-in and refresher training.

## 6. Metrics Tracked
Finance tracks median reimbursement cycle time, auto-extraction accuracy rate, duplicate-receipt catch rate, policy-exception frequency, and audit-finding count each quarter.`
    }
  },

  teams: [
    {
      name: "AI and Data Ops (Workforce Reinvention)",
      group: "Target Team",
      primary: true,
      focus: "Turns AI ambition into daily, governed, measurable workflows — internally and across OpenSesame's Workforce Reinvention mission.",
      collab: "My top-choice team. Bridges clean data governance, automation prototyping (Claude + Python/JS), eval rubrics, and workflow documentation so every department works smarter alongside AI.",
      internIdeas: ["Build reusable prompt & governance templates", "Automate repetitive data-prep & QA checks", "Run eval scorecards proving hours saved"]
    },
    {
      name: "Product",
      group: "Product & Tech",
      focus: "Shapes the roadmap across the Marketplace and Simon AI course builder by turning learner and L&D admin needs into shipped capabilities.",
      collab: "SesameLens directly informs Product discovery: pre-flight PII checks and Marketplace-vs-Simon triage could become native Simon onboarding steps."
    },
    {
      name: "Engineering",
      group: "Product & Tech",
      focus: "Builds and maintains customer-facing learning experiences, integrations, and AI course-generation pipelines.",
      collab: "Clean schema contracts (`sesamelens.v1`) and deterministic tests help AI prototypes hand off smoothly to Engineering."
    },
    {
      name: "Core Engineering",
      group: "Product & Tech",
      focus: "Owns foundational platform architecture, API reliability, SSO, LMS syncing, and scalable data infrastructure.",
      collab: "Structured masking gates and escalation handoff packets reduce noisy tickets and safeguard tenant data."
    },
    {
      name: "Curation",
      group: "Content & Learning",
      focus: "Selects and organizes the right learning paths from 65,000+ courses so customers find high-impact training quickly.",
      collab: "Auto-tagging internal docs to universal Marketplace categories speeds up blended Simon + Marketplace curriculum design."
    },
    {
      name: "Catalog",
      group: "Content & Learning",
      focus: "Manages metadata quality, taxonomy, ingestion, and publisher course readiness across 100+ publishers.",
      collab: "Clean metadata and schema hygiene mirror the exact Data Ops discipline behind reliable AI search and recommendations."
    },
    {
      name: "Exclusive Content",
      group: "Content & Learning",
      focus: "Produces OpenSesame's in-house training library covering timely workplace, compliance, and AI skills topics.",
      collab: "Plain-language idiom flagging highlights where localized scripts can be made globally clear before recording or translation."
    },
    {
      name: "Customer Success",
      group: "Go-To-Market",
      focus: "Helps enterprise L&D leaders adopt OpenSesame, launch training programs, and prove measurable impact.",
      collab: "A 1-minute SesameLens audit gives CSMs an instant visual readout: 'Here's your custom Simon plan + Marketplace matches.'"
    },
    {
      name: "Marketing",
      group: "Go-To-Market",
      focus: "Builds brand awareness, customer stories, launches, and creative campaigns (like past intern project SesameScoop).",
      collab: "Workflow summaries and anonymized ROI stories turn internal AI experiments into crisp thought-leadership content."
    },
    {
      name: "Sales",
      group: "Go-To-Market",
      focus: "Partners with organizations evaluating Marketplace and Simon to solve workforce skill gaps.",
      collab: "Live redacted demo triage helps prospects immediately picture how both products work together on their own policy."
    },
    {
      name: "Sales Operations",
      group: "Go-To-Market",
      focus: "Powers CRM data hygiene, pipeline analytics, forecasting, and GTM automation.",
      collab: "Strong partner for AI and Data Ops: deduplication, schema checks, and clean handoffs boost automation reliability."
    },
    {
      name: "Partnerships",
      group: "Go-To-Market",
      focus: "Grows relationships with LMS platforms (e.g., Workday, Cornerstone) and course publishers.",
      collab: "Standardized JSON blueprints and metadata contracts make cross-platform integration smoother."
    },
    {
      name: "People",
      group: "Operations",
      focus: "Supports hiring, onboarding, culture, and continuous learning for OpenSesame's own workforce.",
      collab: "Internal onboarding policies are prime candidates for Simon + 7-stage Workforce Reinvention playbooks."
    },
    {
      name: "Legal",
      group: "Operations",
      focus: "Protects IP, contracts, privacy compliance, and acceptable-use policies.",
      collab: "Deterministic PII masking and human-in-the-loop accountability gates align directly with Legal's risk standards."
    },
    {
      name: "Compliance",
      group: "Operations",
      focus: "Ensures regulatory standards, security controls, and auditability across global operations.",
      collab: "Audit trails and reproducible eval rubrics ensure AI adoption stays transparent and audit-ready."
    },
    {
      name: "Accounting/Finance",
      group: "Operations",
      focus: "Stewards budgets, financial reporting, forecasting, and procurement discipline.",
      collab: "Transparent, assumption-editable ROI math (like SME hours saved) keeps AI business cases grounded in reality."
    }
  ],

  roadmap: [
    {
      phase: "Phase 1 · Weeks 1–3",
      title: "Align, Listen & Map Data Reality",
      badge: "Stages 1–2",
      color: "#1C3932",
      deliverables: [
        "Shadow AI & Data Ops plus 3 stakeholder teams (e.g., Catalog, Customer Success, Legal) to spot repetitive bottlenecks.",
        "Audit existing data quality, schema pain points, and approved AI tool guardrails (including Claude workflows).",
        "Publish a ranked Opportunity Backlog scored by weekly hours saved, data readiness, and compliance risk."
      ],
      output: "Artifact: Prioritized AI & Data Ops Opportunity Matrix + Baseline Metrics"
    },
    {
      phase: "Phase 2 · Weeks 4–6",
      title: "Prototype Safely with Guardrails",
      badge: "Stages 3–4",
      color: "#F28132",
      deliverables: [
        "Build 1–2 small, testable automations using Python/JS + Claude with deterministic validation before/after LLM calls.",
        "Add PII redaction checks, structured JSON output schemas, and explicit human-in-the-loop review checkpoints.",
        "Run quick user tests with 3–5 internal teammates and iterate on friction points rather than over-engineering."
      ],
      output: "Artifact: Working Prototype + Test Suite + 6-Point Eval Rubric"
    },
    {
      phase: "Phase 3 · Weeks 7–9",
      title: "Intern AI Hackathon & Cross-Team Build",
      badge: "Stage 5",
      color: "#D9661E",
      deliverables: [
        "Team up with interns across Engineering, Product, Curation, and GTM for OpenSesame's Intern AI Hackathon.",
        "Pitch and build a functional customer- or internal-facing prototype (such as integrating SesameLens pre-flight checks with Simon).",
        "Demo live with real sample inputs, honest limitations, and clear next-sprint handoff notes."
      ],
      output: "Artifact: Hackathon Demo + Cross-Functional Architecture Deck"
    },
    {
      phase: "Phase 4 · Weeks 10–12",
      title: "Prove Impact, Document & Hand Off",
      badge: "Stages 6–7",
      color: "#1C3932",
      deliverables: [
        "Measure real before/after outcomes: time saved, edit distance, error catch rate, and user confidence score.",
        "Write crisp SOPs, READMEs, and prompt playbooks so the team keeps getting value after the internship ends.",
        "Present a concise capstone review with honest lessons learned and a 90-day sustainment plan."
      ],
      output: "Artifact: Impact Scorecard + Repeatable Playbook + Handoff Repo"
    }
  ],

  values: [
    {
      name: "Care",
      core: true,
      icon: "shield",
      how: "Respecting learners, teammates, and sensitive data — never letting rushed AI outputs compromise trust, safety, or privacy.",
      proof: "Built PII redaction and human-review accountability directly into SesameLens before any LLM ever sees a document."
    },
    {
      name: "Growth mindset",
      core: true,
      icon: "trend",
      how: "Treating errors, failed tests, and unfamiliar tools as fast feedback loops rather than roadblocks.",
      proof: "When unit tests caught 'boiling the ocean' slipping past substring matching, I upgraded the engine to regex inflection handling + word boundaries."
    },
    {
      name: "Collaboration",
      core: true,
      icon: "layers",
      how: "Building artifacts non-technical and technical teammates can both read, challenge, and immediately use.",
      proof: "Shipped the exact same logic as a Python CLI (for engineers/ops), an interactive web app (for CSMs/SMEs), and a 12-slide deck (for stakeholders)."
    },
    {
      name: "Initiative",
      core: false,
      icon: "compass",
      how: "Spotting a real gap and prototyping a working solution instead of waiting for a fully specified ticket.",
      proof: "Created SesameLens end-to-end with 4 realistic enterprise sample docs, automated reports, and zero login friction."
    },
    {
      name: "Comfort with ambiguity",
      core: false,
      icon: "grid",
      how: "Structuring open-ended problems into transparent assumptions, editable sliders, and testable milestones.",
      proof: "Made the SME hours-saved heuristic explicit and user-adjustable instead of burying magic ROI numbers in code."
    },
    {
      name: "Communication",
      core: false,
      icon: "message",
      how: "Explaining AI tradeoffs plainly — stating both what works today and what still requires human judgment.",
      proof: "Included an honest 'Deterministic vs. Claude LLM' boundary table and failure-mode notes right inside the app."
    },
    {
      name: "AI curiosity",
      core: false,
      icon: "aperture",
      how: "Experimenting actively with AI coding/reasoning workflows while verifying outputs with real tests.",
      proof: "Paired fast AI-assisted iteration with strict Python/Node parity verification so nothing relies on blind faith."
    }
  ],

  reliabilityStack: [
    {
      layer: "01 · Input Hygiene",
      title: "Normalize & validate source text before prompting",
      detail: "Strip messy markdown artifacts, enforce minimum substance thresholds, and split documents into structured sections so downstream prompts never receive junk inputs."
    },
    {
      layer: "02 · Deterministic Redaction Gate",
      title: "Mask PII & secrets with zero hallucination risk",
      detail: "Regex rules catch emails, SSNs, API keys, phones, internal IPs, and dollar totals deterministically before any external LLM API call is ever made."
    },
    {
      layer: "03 · Typed Schema Contracts",
      title: "Versioned `sesamelens.v1` JSON output",
      detail: "Every downstream consumer (UI, analytics warehouse, Simon API, QA scripts) gets predictable keys, types, and round-trip serializable output."
    },
    {
      layer: "04 · Grounded Generation",
      title: "Cite the source policy rule verbatim",
      detail: "Quiz items and module outlines trace straight back to actual sentences in the document — zero invented compliance thresholds or phantom steps."
    },
    {
      layer: "05 · Human-in-the-Loop Controls",
      title: "Accelerate drafts; keep humans accountable",
      detail: "Flags, plain-language rewrites, and Marketplace-vs-Simon splits always present suggested actions for SME approval — never silent auto-publishing."
    },
    {
      layer: "06 · Eval Rubric & Telemetry",
      title: "Score every run with an 8-point quality gate",
      detail: "Track pass rate, PII catch counts, localization delta after rewrites, and unit-test parity between CLI and browser engines."
    }
  ],

  stageMeta: {
    "Align & Prepare": {
      tip: "Add an executive sponsor, scope statement, and baseline AI literacy expectation within the first 30 days."
    },
    "Discover Use Cases": {
      tip: "Name 2–3 concrete role-based tasks where AI drafts, summarizes, or flags anomalies for humans."
    },
    "Decide & Govern": {
      tip: "Clarify approved SSO tools, prohibited data types, escalation contacts, and human accountability rules."
    },
    "Design Workflows": {
      tip: "Document step-by-step checklists, approval thresholds, triage severities, and handoff packets."
    },
    "Activate & Train": {
      tip: "Attach role-based training modules, shift huddles, certification checks, and translation update SLAs."
    },
    "Prove Impact": {
      tip: "Define 3+ measurable KPIs (completion rate, MTTR, TRIR, audit findings, or verified time saved)."
    },
    "Scale & Sustain": {
      tip: "Set a quarterly review cadence, feedback loop from field teams, and global version-control ownership."
    }
  }
};
