# Customer Support Tier-2 Escalation & AI Copilot Playbook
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
Team leads review weekly QA scorecards covering first-response SLA adherence, reopen rate, AI summary accuracy (human edit distance), customer satisfaction (CSAT), and median time to resolution (MTTR). Top-performing resolution patterns feed back into quarterly knowledge-base updates and new-hire onboarding scenarios.
