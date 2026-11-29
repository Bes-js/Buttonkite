import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const cli = join(root, 'bin/buttonkite.mjs');

function scratch(t) {
  const directory = mkdtempSync(join(tmpdir(), 'buttonkite-installer-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  return directory;
}

function invoke(cwd, args, entry = cli) {
  return spawnSync(process.execPath, [entry, ...args], { cwd, encoding: 'utf8' });
}

test('previews and installs all distinct destinations, then repeats without changes', (t) => {
  const project = scratch(t);
  const args = ['init', '--ai', 'all', '--project', project];
  const preview = invoke(root, [...args, '--dry-run']);
  assert.equal(preview.status, 0, preview.stderr);
  assert.equal(preview.stdout.match(/Would install:/g)?.length, 3);
  assert.deepEqual(readdirSync(project), []);

  const installed = invoke(root, args);
  assert.equal(installed.status, 0, installed.stderr);
  const skill = readFileSync(join(root, 'skills/buttonkite/SKILL.md'), 'utf8');
  for (const folder of ['.agents', '.claude', '.github']) {
    const parent = join(project, folder, 'skills');
    assert.deepEqual(readdirSync(parent), ['buttonkite']);
    const directory = join(parent, 'buttonkite');
    assert.equal(readFileSync(join(directory, 'SKILL.md'), 'utf8'), skill);
    assert.ok(existsSync(join(directory, 'references/static-delivery.md')));
    assert.ok(existsSync(join(directory, 'scripts/contrast.mjs')));
  }
  const repeated = invoke(project, ['init', '--ai', 'all']);
  assert.equal(repeated.status, 0, repeated.stderr);
  assert.equal(repeated.stdout.match(/Already current:/g)?.length, 3);
});

test('updates a managed version and preserves a local edit on a subsequent update', (t) => {
  const project = scratch(t);
  const packed = scratch(t);
  const original = invoke(project, ['init', '--ai', 'codex']);
  assert.equal(original.status, 0, original.stderr);

  for (const path of ['bin/buttonkite.mjs', 'engine/inventory.mjs', 'skills/buttonkite', 'package.json']) {
    cpSync(join(root, path), join(packed, path), { recursive: true });
  }
  const nextCli = join(packed, 'bin/buttonkite.mjs');
  const nextSkill = join(packed, 'skills/buttonkite/SKILL.md');
  const revised = readFileSync(nextSkill, 'utf8') + '\nFresh package contents.\n';
  writeFileSync(nextSkill, revised);
  const destination = join(project, '.agents/skills/buttonkite/SKILL.md');
  const originalText = readFileSync(destination, 'utf8');
  const preview = invoke(project, ['update', '--ai', 'codex', '--dry-run'], nextCli);
  assert.equal(preview.status, 0, preview.stderr);
  assert.match(preview.stdout, /Would update:/);
  assert.equal(readFileSync(destination, 'utf8'), originalText);

  const update = invoke(project, ['update', '--ai', 'codex'], nextCli);
  assert.equal(update.status, 0, update.stderr);
  assert.equal(readFileSync(destination, 'utf8'), revised);
  const edited = revised + '\nLocal edits.\n';
  writeFileSync(destination, edited);
  const refused = invoke(project, ['update', '--ai', 'codex']);
  assert.equal(refused.status, 1);
  assert.match(refused.stderr, /has local changes/);
  assert.equal(readFileSync(destination, 'utf8'), edited);
  assert.deepEqual(readdirSync(join(project, '.agents/skills')), ['buttonkite']);
});

test('preflights an unmanaged installation before writing any agent directories', (t) => {
  const project = scratch(t);
  const existing = join(project, '.claude/skills/buttonkite');
  mkdirSync(existing, { recursive: true });
  writeFileSync(join(existing, 'SKILL.md'), 'Existing local content');
  const result = invoke(project, ['init', '--ai', 'all']);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /unmanaged/);
  assert.equal(readFileSync(join(existing, 'SKILL.md'), 'utf8'), 'Existing local content');
  assert.deepEqual(readdirSync(project), ['.claude']);
});

test('keeps installs inside the selected project', (t) => {
  const project = scratch(t);
  const outside = scratch(t);
  symlinkSync(outside, join(project, '.agents'), 'junction');
  const result = invoke(project, ['init', '--ai', 'codex']);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /regular skill directory/);
  assert.deepEqual(readdirSync(outside), []);
});
