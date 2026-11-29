#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lintHtml, score as lintScore } from '../../skills/buttonkite/scripts/lint-html.mjs';

const tasks = JSON.parse(readFileSync(new URL('tasks.json', import.meta.url), 'utf8'));
const dirs = (path) => (existsSync(path) ? readdirSync(path, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort() : []);
const stats = (values) => (values.length ? { mean: values.reduce((a, b) => a + b, 0) / values.length, min: Math.min(...values), max: Math.max(...values), n: values.length } : null);

export function scoreRun(task, html) {
  const findings = lintHtml(html);
  const missed = task.requires.filter((r) => !new RegExp(r.test, 'i').test(html)).map((r) => r.id);
  return { lint: lintScore(findings), criteria: 100 * (1 - missed.length / task.requires.length), missed, findings };
}

// Layout: <dir>/<skill>/<task-id>/run-<n>/index.html, optional usage.json {input_tokens, output_tokens, seconds}
export function scoreDirectory(root) {
  const results = [];
  for (const skill of dirs(root)) {
    for (const task of tasks) {
      const runs = [];
      for (const run of dirs(join(root, skill, task.id))) {
        const file = join(root, skill, task.id, run, 'index.html');
        if (!existsSync(file)) continue;
        const usagePath = join(root, skill, task.id, run, 'usage.json');
        runs.push({ ...scoreRun(task, readFileSync(file, 'utf8')), usage: existsSync(usagePath) ? JSON.parse(readFileSync(usagePath, 'utf8')) : {} });
      }
      if (runs.length) {
        const usage = (key) => stats(runs.map((r) => r.usage[key]).filter(Number.isFinite));
        results.push({ skill, task: task.id, runs: runs.length, lint: stats(runs.map((r) => r.lint)), criteria: stats(runs.map((r) => r.criteria)), input: usage('input_tokens'), output: usage('output_tokens'), seconds: usage('seconds'), missed: [...new Set(runs.flatMap((r) => r.missed))] });
      }
    }
  }
  return results;
}

const cell = (s, digits = 0) => (s ? `${s.mean.toFixed(digits)}${s.n > 1 ? ` (${s.min.toFixed(digits)}-${s.max.toFixed(digits)})` : ''}` : '-');

export function table(results) {
  const rows = results.map((r) => `| ${r.skill} | ${r.task} | ${r.runs} | ${cell(r.lint)} | ${cell(r.criteria)} | ${cell(r.input)} | ${cell(r.output)} | ${cell(r.seconds, 1)} | ${r.missed.join(', ') || '-'} |`);
  const thin = results.some((r) => r.runs < 3) ? '\n\nSome cells have fewer than 3 runs, so their range says nothing about variance. Run each skill and task 5 times before comparing.' : '';
  return `| Skill | Task | Runs | Lint (0-100) | Criteria % | Input tokens | Output tokens | Seconds | Missed criteria |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n${rows.join('\n')}${thin}`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = process.argv[2];
  if (!root || !existsSync(root)) {
    console.error('Usage: node benchmarks/eval/score.mjs <results-dir>\nLayout: <dir>/<skill>/<task-id>/run-<n>/index.html (+ usage.json). Task ids and prompts: benchmarks/eval/tasks.json');
    process.exit(1);
  }
  const results = scoreDirectory(root);
  console.log(process.argv.includes('--json') ? JSON.stringify(results, null, 2) : results.length ? table(results) : 'No runs found.');
}
