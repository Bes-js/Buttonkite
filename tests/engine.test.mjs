import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { buildRelease, check, root, workflowPlan } from '../engine/project.mjs';

test('source and generated files agree', () => {
  assert.equal(check().name, 'buttonkite');
});

test('workflow routing includes action-specific guidance', () => {
  assert.match(workflowPlan('design').steps, /reading order/);
  assert.match(workflowPlan('performance').references.join(' '), /performance\.md/);
  assert.throws(() => workflowPlan('shipping'), /Unknown workflow/);
  assert.throws(() => workflowPlan('constructor'), /Unknown workflow/);
});

test('release is deterministic, deployable, and checked for tampering', () => {
  const target = mkdtempSync(join(tmpdir(), 'buttonkite-test-'));
  try {
    const release = buildRelease(target);
    assert.equal(buildRelease(target), release);
    const manifest = JSON.parse(readFileSync(join(release, 'release.json'), 'utf8'));
    assert.deepEqual(manifest.author, { name: 'Bes-js', url: 'https://github.com/Bes-js' });
    for (const file of manifest.files) {
      const digest = createHash('sha256').update(readFileSync(join(release, file.path))).digest('hex');
      assert.equal(digest, file.sha256);
    }
    const prefix = 'skills/buttonkite/SKILL.md';
    const original = readFileSync(join(root, prefix));
    assert.deepEqual(readFileSync(join(release, 'plugin', prefix)), original);
    const portable = join(release, 'portable/buttonkite/SKILL.md');
    assert.deepEqual(readFileSync(portable), original);
    assert.ok(manifest.files.some((file) => file.path === 'portable/buttonkite/scripts/contrast.mjs'));
    assert.ok(manifest.files.some((file) => file.path === 'portable/buttonkite/references/semantic-html.md'));
    assert.ok(manifest.files.some((file) => file.path === 'plugin/commands/frontend-refine.md'));
    assert.ok(manifest.files.some((file) => file.path === 'plugin/.claude-plugin/plugin.json'));
    assert.ok(manifest.files.some((file) => file.path === 'plugin/.codex-plugin/plugin.json'));
    assert.ok(manifest.files.some((file) => file.path === 'plugin/.cursor-plugin/plugin.json'));
    assert.ok(manifest.files.some((file) => file.path === 'codex-project/.codex/agents/frontend-state-reviewer.toml'));
    writeFileSync(portable, 'changed');
    assert.throws(() => buildRelease(target), /Existing release differs/);
  } finally {
    rmSync(target, { recursive: true, force: true });
  }
});
