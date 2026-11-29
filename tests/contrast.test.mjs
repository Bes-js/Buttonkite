import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const script = fileURLToPath(new URL('../skills/buttonkite/scripts/contrast.mjs', import.meta.url));
const contrast = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

test('calculates the extreme and equal-color contrast ratios', () => {
  const extreme = contrast('#000', '#fff', '21');
  assert.equal(extreme.status, 0);
  assert.match(extreme.stdout, /21\.000:1/);
  const equal = contrast('123456', '#123456', '1');
  assert.equal(equal.status, 0);
  assert.match(equal.stdout, /1\.000:1/);
});

test('uses the unrounded ratio for its threshold decision', () => {
  assert.equal(contrast('#777', '#fff', '4.4781').status, 1);
  assert.equal(contrast('#767676', '#fff').status, 0);
});

test('rejects missing and unsupported values', () => {
  assert.equal(contrast('#000').status, 2);
  assert.equal(contrast('#000a', '#fff').status, 2);
  assert.equal(contrast('#000', '#fff', 'nan').status, 2);
});
