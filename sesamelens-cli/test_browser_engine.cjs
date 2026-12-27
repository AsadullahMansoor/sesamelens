const assert = require('node:assert/strict');
require('../web/engine.js');
const engine = globalThis.SesameLensEngine;
const doc = '# Contact alice@example.com\n\n## One\nA policy must be reviewed.\n\n## Two\nAnother policy must be checked.\n\n## Three\nAlways review this policy.';
const result = engine.analyzeDocument(doc, {targetMinutes: 1});
assert.equal(result.document.title, 'Contact [REDACTED_EMAIL]');
assert(!JSON.stringify(engine.stripInternal(result)).includes('alice@example.com'));
assert.equal(result.simon_blueprint.modules.length, 1);
assert.equal(result.simon_blueprint.modules[0].minutes, 1);
assert.match(result.eval_rubric.checks[0].detail, /human review/i);
const currencyResult = engine.redactAndScan('Expenses include $1,250.00 and $5000.00.');
assert(!currencyResult.redacted.includes('$5000.00'));
assert.equal(currencyResult.findings.find((finding) => finding.category === 'currency_amount').count, 2);
console.log('Browser engine regression checks passed');

