#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dataUrl = new URL('../data/', import.meta.url);
const files = { style: 'styles', palette: 'palettes', font: 'fonts', reasoning: 'reasoning', ux: 'ux', chart: 'charts', motion: 'motion', icon: 'icons', stack: 'stacks', react: 'react' };
const stop = new Set(['a', 'an', 'and', 'the', 'for', 'of', 'to', 'in', 'on', 'with', 'my', 'our', 'app', 'site', 'website', 'page', 'new']);
const weights = { keywords: 3, product: 3, stack: 3, concept: 3, name: 2, mood: 2, area: 2, topic: 2, chart: 2, pattern: 2 };

export function load(kind) {
  const [head, ...lines] = readFileSync(new URL(`${files[kind]}.psv`, dataUrl), 'utf8').trim().split('\n');
  const columns = head.split('|');
  return lines.map((line) => Object.fromEntries(line.split('|').map((value, i) => [columns[i], value])));
}

const tokens = (text) => text.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !stop.has(t)).map((t) => (t.length > 3 ? t.replace(/(ing|es|s)$/, '') : t));

export function rank(rows, query, limit = 3) {
  const terms = [...new Set(tokens(query))];
  const docs = rows.map((row) => {
    const counts = new Map();
    let length = 0;
    for (const [field, value] of Object.entries(row)) {
      if (field === 'id') continue;
      for (const token of tokens(value)) {
        counts.set(token, (counts.get(token) ?? 0) + (weights[field] ?? 1));
        length += weights[field] ?? 1;
      }
    }
    return { row, counts, length };
  });
  const average = docs.reduce((sum, doc) => sum + doc.length, 0) / docs.length;
  const scored = docs.map(({ row, counts, length }) => {
    let score = 0;
    for (const term of terms) {
      const tf = counts.get(term) ?? 0;
      if (!tf) continue;
      const df = docs.filter((doc) => doc.counts.has(term)).length;
      const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
      score += idf * ((tf * 2.5) / (tf + 1.5 * (0.25 + 0.75 * (length / average))));
    }
    return { row, score };
  });
  return scored.filter((hit) => hit.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((hit) => hit.row);
}

const byId = (kind, id) => load(kind).find((row) => row.id === id);
const tokenLine = (p, prefix = '') => `bg ${p[`${prefix}bg`]} fg ${p[`${prefix}fg`]} primary ${p[`${prefix}primary`]} on-primary ${p[`${prefix}on_primary`]}`;

function formatStyle(s) {
  return `${s.name} [${s.family}] ${s.id}\n  look: ${s.look}\n  type: ${s.type}\n  surface: ${s.surface}\n  motion: ${s.motion}\n  best for: ${s.best_for}; avoid for: ${s.avoid_for}\n  watch: ${s.risks}`;
}

const formatPalette = (p) => `${p.name} ${p.id}: light ${tokenLine(p)} muted ${p.muted} accent ${p.accent} border ${p.border}; dark ${tokenLine(p, 'd')}`;
const formatFont = (f) => `${f.heading} / ${f.body} / ${f.mono} (${f.mood}; ${f.note})`;

const mix = (from, to, amount) => `#${[1, 3, 5].map((i) => Math.round(parseInt(from.slice(i, i + 2), 16) * amount + parseInt(to.slice(i, i + 2), 16) * (1 - amount)).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
// Dark muted text and borders are derived from the dark foreground so they always stay readable on the dark background.
export const darkMuted = (p) => mix(p.dfg, p.dbg, 0.72);
export const darkBorder = (p) => mix(p.dfg, p.dbg, 0.18);

export function css(p) {
  const rule = (bg, fg, muted, primary, on, accent, border) => `--bg:${bg};--fg:${fg};--muted:${muted};--primary:${primary};--on-primary:${on};--accent:${accent};--border:${border}`;
  return `:root{${rule(p.bg, p.fg, p.muted, p.primary, p.on_primary, p.accent, p.border)}}\n@media (prefers-color-scheme:dark){:root{${rule(p.dbg, p.dfg, darkMuted(p), p.dprimary, p.don_primary, p.accent, darkBorder(p))}}}`;
}

export function designSystem(query, { tokens: withCss = false } = {}) {
  const [match, ...others] = rank(load('reasoning'), query, 3);
  if (!match) return `No rule matches "${query}". Try product words such as "fintech dashboard" or a mood such as "calm editorial", or search one domain with --domain style|palette|font.`;
  const style = byId('style', match.style);
  const alt = byId('style', match.alt_style);
  const palette = byId('palette', match.palette);
  const font = byId('font', match.font);
  const lines = [
    `DESIGN SYSTEM for "${query}" (matched: ${match.product})`,
    `style: ${formatStyle(style)}`,
    `alt style: ${alt.name} (${alt.id}): ${alt.look}`,
    `palette: ${formatPalette(palette)}`,
    `fonts: ${formatFont(font)}`,
    `layout: ${match.layout}`,
    `must: ${match.must}`,
    `avoid: ${match.avoid}`,
    `rule: ${match.rule}`,
  ];
  if (others.length) lines.push(`also close: ${others.map((row) => row.product).join('; ')}`);
  if (withCss) lines.push(css(palette));
  return lines.join('\n');
}

const clip = (text, max = 150) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

function show(kind, row) {
  if (kind === 'style') return `- ${row.id}: ${row.name} [${row.family}] look: ${row.look}; surface: ${row.surface}; best for: ${row.best_for}`;
  if (kind === 'palette') return `- ${formatPalette(row)}`;
  if (kind === 'font') return `- ${row.id}: ${formatFont(row)}; best for: ${row.best_for}`;
  if (kind === 'reasoning') return `- ${row.id}: ${row.product}: style ${row.style}/${row.alt_style}, palette ${row.palette}, fonts ${row.font}; rule: ${row.rule}`;
  const fields = Object.entries(row).filter(([key]) => key !== 'id' && key !== 'keywords');
  return `- ${row.id}: ${fields.map(([key, value]) => `${key}: ${clip(value)}`).join('; ')}`;
}

function main(argv) {
  const flags = new Set(['--design-system', '--css', '--list']);
  const options = {};
  const words = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (flags.has(argv[i])) options[argv[i]] = true;
    else if (argv[i] === '--domain' || argv[i] === '-n') options[argv[i]] = argv[++i];
    else words.push(argv[i]);
  }
  const query = words.join(' ').trim();
  const kind = options['--domain'];
  if (kind && !files[kind]) throw new Error(`Unknown domain ${kind}. Choose ${Object.keys(files).join(', ')}.`);
  if (options['--list']) return load(kind ?? 'style').map((row) => `${row.id}${row.name ? `: ${row.name}` : ''}`).join('\n');
  if (!query) throw new Error('Usage: node search.mjs "<product or mood words>" [--design-system [--css]] [--domain style|palette|font|reasoning|ux|chart|motion|icon|stack|react] [-n 3] [--list]');
  if (!kind || options['--design-system']) return designSystem(query, { tokens: options['--css'] });
  const hits = rank(load(kind), query, Number(options['-n'] ?? 3));
  return hits.length ? hits.map((row) => show(kind, row)).join('\n') : `No ${kind} matches "${query}".`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
