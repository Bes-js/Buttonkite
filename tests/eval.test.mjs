import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { lintHtml } from '../skills/buttonkite/scripts/lint-html.mjs';
import { scoreDirectory, table } from '../benchmarks/eval/score.mjs';

const good = '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pay</title><style>body{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}a:focus-visible{outline:2px solid #05f}</style></head><body><main><h1>Pay</h1><form><fieldset><legend>Delivery</legend></fieldset><label for="e">Email</label><input id="e" type="email" autocomplete="email" aria-describedby="e-err"><p id="e-err" role="alert"></p><button type="submit">Pay</button></form></main></body></html>';

test('lint passes a clean page and flags a broken one', () => {
  assert.deepEqual(lintHtml(good), []);
  const ids = lintHtml('<html><body><img src=a.png><div onclick="x()">x</div></body></html>').map((f) => f.id);
  for (const id of ['lang', 'viewport', 'img-alt', 'click-div', 'main']) assert.ok(ids.includes(id), id);
});

test('lint catches low contrast and removed focus rings', () => {
  const ids = lintHtml('<html lang="en"><head><meta name="viewport" content="width=device-width"><title>t</title><style>a{outline:none}.x{color:#bbb;background:#fff}</style></head><body><main><h1>x</h1></main></body></html>').map((f) => f.id);
  assert.ok(ids.includes('contrast') && ids.includes('focus-outline'));
});

test('score aggregates repeated runs per skill and task', () => {
  const root = mkdtempSync(join(tmpdir(), 'eval-'));
  for (const [skill, runs] of [['a', [good, good]], ['b', ['<html><body></body></html>']]]) {
    runs.forEach((html, i) => {
      const dir = join(root, skill, 'checkout-form', `run-${i + 1}`);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'index.html'), html);
      writeFileSync(join(dir, 'usage.json'), JSON.stringify({ input_tokens: 1000 * (i + 1), seconds: 10 }));
    });
  }
  const results = scoreDirectory(root);
  const a = results.find((r) => r.skill === 'a');
  const b = results.find((r) => r.skill === 'b');
  assert.equal(a.runs, 2);
  assert.equal(a.criteria.mean, 100);
  assert.equal(a.input.min, 1000);
  assert.equal(a.input.max, 2000);
  assert.ok(b.criteria.mean < 50 && b.missed.includes('labels'));
  assert.match(table(results), /fewer than 3 runs/);
});
