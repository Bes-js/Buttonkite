#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { cpSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { inventory } from '../engine/inventory.mjs';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const source = fileURLToPath(new URL('../skills/buttonkite/', import.meta.url));
const receipt = '.buttonkite-install.json';
const agentFolders = new Map([
  ['universal', '.agents'], ['codex', '.agents'], ['cursor', '.agents'],
  ['opencode', '.agents'], ['gemini', '.agents'], ['claude', '.claude'], ['copilot', '.github'],
]);

const help = `Buttonkite ${version}

Usage: buttonkite <init|update> [--ai <name>] [--project <dir> | --global] [--dry-run]

  init          Install the bundled skill
  update        Refresh a skill installed by this CLI with the bundled version
  --ai          ${[...agentFolders.keys(), 'all'].join(', ')} (default: universal)
  --project     Target project directory (default: current directory)
  --global      Install in the current user's skill directories
  --dry-run     Preview the operation without writing files
  --version     Show the CLI version
`;

function fingerprint(directory) {
  const files = inventory(directory, { skip: (path, name) => path === receipt || name === '.DS_Store' });
  return createHash('sha256').update(JSON.stringify(files)).digest('hex');
}

function skillTarget(base, folder) {
  for (const part of [folder, 'skills']) {
    base = join(base, part);
    const entry = lstatSync(base, { throwIfNoEntry: false });
    if (entry && !entry.isDirectory()) throw new Error(`Expected a regular skill directory at ${base}`);
  }
  return join(base, 'buttonkite');
}

function resolveAction(target, command, expected) {
  const existing = lstatSync(target, { throwIfNoEntry: false });
  if (!existing) {
    if (command === 'update') throw new Error(`Buttonkite is missing at ${target}. Run init with the same options first.`);
    return 'install';
  }
  if (!existing.isDirectory()) throw new Error(`Existing path is not a regular directory: ${target}`);

  const current = fingerprint(target);
  if (current === expected) return 'unchanged';
  const marker = join(target, receipt);
  if (!lstatSync(marker, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`Existing skill is unmanaged at ${target}. Move it aside before running init.`);
  }
  let installed;
  try { installed = JSON.parse(readFileSync(marker, 'utf8')); }
  catch { throw new Error(`Could not read the install metadata at ${marker}`); }
  if (installed?.name !== 'buttonkite' || installed.digest !== current) {
    throw new Error(`Existing skill has local changes at ${target}. Keep or move it aside before reinstalling.`);
  }
  if (command === 'init') throw new Error(`A different Buttonkite version is at ${target}. Run update with the same options.`);
  return 'update';
}

function install(target, command, expected) {
  const parent = dirname(target);
  mkdirSync(parent, { recursive: true });
  const lock = join(parent, '.buttonkite-install.lock');
  try { mkdirSync(lock); }
  catch (error) {
    if (error.code === 'EEXIST') throw new Error(`Another Buttonkite operation is using ${parent} (lock: ${lock}).`);
    throw error;
  }

  let stage;
  let keepBackup = false;
  try {
    const action = resolveAction(target, command, expected);
    if (action === 'unchanged') return action;
    stage = mkdtempSync(join(parent, '.buttonkite-stage-'));
    const next = join(stage, 'next');
    const previous = join(stage, 'previous');
    cpSync(source, next, { recursive: true, filter: (path) => basename(path) !== '.DS_Store' });
    if (fingerprint(next) !== expected) throw new Error('Bundled skill changed while being copied. Retry the command.');
    writeFileSync(join(next, receipt), JSON.stringify({ name: 'buttonkite', version, digest: expected }) + '\n', { flag: 'wx' });

    // Recheck after staging so edits made during the copy are caught.
    if (resolveAction(target, command, expected) !== action) throw new Error(`Install target changed during setup: ${target}. Retry the command.`);
    if (action === 'update') renameSync(target, previous);
    try { renameSync(next, target); }
    catch (error) {
      if (action === 'update') {
        try { renameSync(previous, target); }
        catch {
          keepBackup = true;
          throw new Error(`Could not restore ${target}. Previous skill is at ${previous}.`);
        }
      }
      throw error;
    }
    return action;
  } finally {
    try { if (stage && !keepBackup) rmSync(stage, { recursive: true, force: true }); }
    finally { rmdirSync(lock); }
  }
}

function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { ai: { type: 'string', default: 'universal' }, project: { type: 'string' }, global: { type: 'boolean' }, 'dry-run': { type: 'boolean' }, help: { type: 'boolean', short: 'h' }, version: { type: 'boolean' } },
  });
  const [command = 'help'] = positionals;
  if (values.version) { console.log(version); return; }
  if (command === 'help' || values.help) { console.log(help); return; }
  if (positionals.length !== 1 || !['init', 'update'].includes(command)) throw new Error(help);
  if (values.global && values.project) throw new Error('Choose either --project or --global.');
  if (values.ai !== 'all' && !agentFolders.has(values.ai)) throw new Error(`Unknown --ai ${values.ai}. Run buttonkite --help.`);
  const base = realpathSync(values.global ? homedir() : resolve(values.project ?? process.cwd()));
  if (!lstatSync(base).isDirectory()) throw new Error(`Expected a project directory at ${base}`);
  const agents = values.ai === 'all' ? [...agentFolders.keys()] : [values.ai];
  const folders = new Set(agents.map((agent) => values.global && agent === 'copilot' ? '.copilot' : agentFolders.get(agent)));
  const expected = fingerprint(source);
  const targets = [...folders].map((folder) => skillTarget(base, folder));
  const plan = targets.map((target) => ({ target, action: resolveAction(target, command, expected) }));
  for (const { target, action } of plan) {
    const result = values['dry-run'] ? action : install(target, command, expected);
    const label = result === 'unchanged' ? 'Already current' : values['dry-run'] ? `Would ${result}` : result === 'install' ? 'Installed' : 'Updated';
    console.log(`${label}: ${target}`);
  }
}

try { main(); }
catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
