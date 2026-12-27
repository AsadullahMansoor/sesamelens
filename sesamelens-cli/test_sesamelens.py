import json
import unittest
from pathlib import Path

from sesamelens import analyze_document, apply_plain_rewrites, redact_and_scan

SAMPLE_DIR = Path(__file__).resolve().parent.parent / "sample-docs"


class TestSesameLens(unittest.TestCase):
    def test_pii_redaction_masks_all_sensitive_types(self):
        raw = (
            "Email alice@example.com, SSN 123-45-6789, phone 503-555-0199, "
            "key sk-proj-1234567890abcdef, server 10.20.30.40, "
            "totals $1,250.00 and $5000.00."
        )
        redacted, findings = redact_and_scan(raw)
        self.assertNotIn("alice@example.com", redacted)
        self.assertNotIn("123-45-6789", redacted)
        self.assertNotIn("503-555-0199", redacted)
        self.assertNotIn("sk-proj-1234567890abcdef", redacted)
        self.assertNotIn("10.20.30.40", redacted)
        self.assertNotIn("$1,250.00", redacted)
        self.assertNotIn("$5000.00", redacted)
        self.assertEqual(len(findings), 6)
        currency = next(f for f in findings if f.category == "currency_amount")
        self.assertEqual(currency.count, 2)

    def test_all_sample_docs_produce_valid_schema(self):
        files = sorted(SAMPLE_DIR.glob("*.md"))
        self.assertGreaterEqual(len(files), 4)
        for path in files:
            result = analyze_document(
                path.read_text(encoding="utf-8"),
                target_minutes=20,
                target_languages=25,
                department="TestDept",
            )
            # Round-trip JSON serializability check
            encoded = json.dumps(result)
            self.assertIn("sesamelens.v1", encoded)
            self.assertEqual(len(result["workforce_reinvention_7_stages"]), 7)
            total_mins = sum(m["minutes"] for m in result["simon_blueprint"]["modules"])
            self.assertEqual(total_mins, 20)
            self.assertEqual(
                result["build_vs_buy_triage"]["recommended_split_percent"]["build_custom_in_simon"]
                + result["build_vs_buy_triage"]["recommended_split_percent"]["source_from_marketplace"],
                100,
            )

    def test_ai_policy_flags_idioms_and_pii(self):
        text = (SAMPLE_DIR / "ai-acceptable-use-policy.md").read_text(encoding="utf-8")
        result = analyze_document(text, target_minutes=15, target_languages=70, department="Legal & IT")
        self.assertGreaterEqual(result["data_governance_pii"]["total_sensitive_tokens"], 5)
        idioms = [i["phrase"] for i in result["localization_audit"]["idiom_flags"]]
        self.assertIn("move the needle", idioms)
        self.assertIn("boil the ocean", idioms)
        self.assertIn("deep end without a paddle", idioms)
        self.assertGreaterEqual(len(result["simon_blueprint"]["grounded_quiz_items"]), 2)

    def test_plain_rewrites_improve_localization_score(self):
        text = (SAMPLE_DIR / "ai-acceptable-use-policy.md").read_text(encoding="utf-8")
        before = analyze_document(text, target_minutes=15, target_languages=70)
        rewritten, count = apply_plain_rewrites(text)
        after = analyze_document(rewritten, target_minutes=15, target_languages=70)
        self.assertGreaterEqual(count, 3)
        self.assertEqual(len(after["localization_audit"]["idiom_flags"]), 0)
        self.assertGreater(
            after["localization_audit"]["readiness_score"],
            before["localization_audit"]["readiness_score"],
        )

    def test_word_boundaries_prevent_false_acronym_hits(self):
        text = "# Translation Guidelines\nGenerate accurate corporate explanations for employees across teams."
        result = analyze_document(text, target_minutes=10, target_languages=10)
        prove_stage = next(
            s for s in result["workforce_reinvention_7_stages"] if s["stage"] == "Prove Impact"
        )
        self.assertEqual(prove_stage["matched_signals"], [])


    def test_title_is_redacted_in_report(self):
        result = analyze_document("# Contact alice@example.com\n\nPolicy must be reviewed.")
        self.assertEqual(result["document"]["title"], "Contact [REDACTED_EMAIL]")
        self.assertNotIn("alice@example.com", json.dumps(result))

    def test_short_duration_and_invalid_inputs(self):
        text = "# Policy\n\n## One\nOne.\n\n## Two\nTwo.\n\n## Three\nThree."
        result = analyze_document(text, target_minutes=1)
        modules = result["simon_blueprint"]["modules"]
        self.assertEqual([m["minutes"] for m in modules], [1])
        with self.assertRaises(ValueError):
            analyze_document(text, target_minutes=0)
        with self.assertRaises(ValueError):
            analyze_document(text, target_languages=0)

if __name__ == "__main__":
    unittest.main()
