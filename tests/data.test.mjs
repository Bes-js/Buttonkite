import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import test from 'node:test';
import { darkBorder, darkMuted, designSystem, load, rank } from '../skills/buttonkite/scripts/search.mjs';

const styles = load('style');
const palettes = load('palette');
const fonts = load('font');
const rules = load('reasoning');
const luminance = (hex) => {
  const [r, g, b] = hex.slice(1).match(/../g).map((c) => {
    const s = parseInt(c, 16) / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('data sets keep their size and unique ids', () => {
  assert.ok(styles.length >= 80, `styles ${styles.length}`);
  assert.ok(rules.length >= 190, `reasoning rules ${rules.length}`);
  assert.ok(palettes.length >= 150 && fonts.length >= 70);
  for (const rows of [styles, palettes, fonts, rules]) {
    assert.equal(new Set(rows.map((row) => row.id)).size, rows.length);
    for (const row of rows) for (const [key, value] of Object.entries(row)) assert.ok(value?.trim(), `${row.id}.${key} is empty`);
  }
});

test('every reasoning rule points at existing styles, palettes, and fonts', () => {
  const ids = (rows) => new Set(rows.map((row) => row.id));
  for (const rule of rules) {
    assert.ok(ids(styles).has(rule.style) && ids(styles).has(rule.alt_style) && rule.style !== rule.alt_style, rule.id);
    assert.ok(ids(palettes).has(rule.palette), `${rule.id} palette ${rule.palette}`);
    assert.ok(ids(fonts).has(rule.font), `${rule.id} font ${rule.font}`);
    assert.match(rule.rule, /^IF .+ THEN /, `${rule.id} rule format`);
  }
});

test('every style is used by at least one rule', () => {
  const used = new Set(rules.flatMap((rule) => [rule.style, rule.alt_style]));
  const unused = styles.filter((style) => !used.has(style.id)).map((style) => style.id);
  assert.deepEqual(unused, []);
});

test('palette text and controls meet WCAG AA in light and dark', () => {
  for (const p of palettes) {
    for (const [name, a, b, min] of [
      ['fg on bg', p.fg, p.bg, 4.5], ['muted on bg', p.muted, p.bg, 4.5], ['on-primary on primary', p.on_primary, p.primary, 4.5],
      ['dark fg on bg', p.dfg, p.dbg, 4.5], ['dark muted-ish primary on bg', p.dprimary, p.dbg, 4.5], ['dark on-primary on primary', p.don_primary, p.dprimary, 4.5],
      ['border on bg is visible', p.border, p.bg, 1.15],
      ['derived dark muted on dark bg', darkMuted(p), p.dbg, 4.5], ['derived dark border on dark bg', darkBorder(p), p.dbg, 1.15],
    ]) assert.ok(ratio(a, b) >= min, `${p.id}: ${name} ${ratio(a, b).toFixed(2)}`);
  }
});

test('search finds the right kind of product', () => {
  const top = (query) => rank(rules, query, 1)[0]?.product.toLowerCase();
  assert.match(top('crypto wallet'), /crypto|wallet/);
  assert.match(top('restaurant menu'), /restaurant|cafe|food/);
  assert.match(top('kids learning app'), /kid|child|learning/);
  assert.match(top('law firm'), /law|legal/);
});

test('design system output stays small', () => {
  for (const query of ['fintech dashboard', 'boutique hotel', 'indie game page', 'developer docs']) {
    const out = designSystem(query, { tokens: true });
    assert.ok(out.startsWith('DESIGN SYSTEM'), out);
    assert.ok(Buffer.byteLength(out) < 2600, `${query}: ${Buffer.byteLength(out)} bytes`);
  }
  assert.match(designSystem('zzzz qqqq'), /No rule matches/);
});

test('data files are not loaded into context by SKILL.md', () => {
  assert.ok(statSync(new URL('../skills/buttonkite/SKILL.md', import.meta.url)).size < 4200);
});

const extra = { ux: load('ux'), stack: load('stack'), react: load('react'), chart: load('chart'), motion: load('motion'), icon: load('icon') };

test('lookup data sets keep their size, unique ids, and valid enums', () => {
  const minimum = { ux: 120, stack: 150, react: 60, chart: 25, motion: 20, icon: 40 };
  for (const [kind, rows] of Object.entries(extra)) {
    assert.ok(rows.length >= minimum[kind], `${kind} ${rows.length}`);
    assert.equal(new Set(rows.map((row) => row.id)).size, rows.length, kind);
    for (const row of rows) for (const [key, value] of Object.entries(row)) assert.ok(value?.trim(), `${row.id}.${key} is empty`);
  }
  assert.ok(extra.ux.every((row) => ['high', 'medium', 'low'].includes(row.severity)));
  const stacks = new Set(extra.stack.map((row) => row.stack));
  for (const name of ['tailwind', 'nextjs', 'react', 'vue', 'svelte', 'astro', 'angular', 'shadcn', 'html-css', 'nuxt']) assert.ok(stacks.has(name), name);
  assert.ok(extra.stack.filter((row) => row.stack === 'tailwind').length >= 14);
});

test('lookup searches return the right rows in a small answer', () => {
  const top = (kind, query) => rank(extra[kind], query, 1)[0];
  assert.match(top('stack', 'tailwind dark mode').stack, /tailwind/);
  assert.match(top('ux', 'form inline error message').area, /form|valid|error/);
  assert.match(top('chart', 'part of whole share').chart, /donut|treemap|stacked|bar/i);
  assert.match(top('motion', 'modal dialog').pattern, /modal/i);
  assert.match(top('react', 'slow typing input lag').area, /state|rendering|concurrency|effects|memoization|forms/);
  assert.match(top('icon', 'trash remove delete').concept, /delete|remove/i);
});

test('font pairs cover the main non-Latin scripts', () => {
  const scripts = fonts.map((font) => font.keywords).join(' ');
  for (const word of ['arabic', 'hebrew', 'japanese', 'korean', 'chinese', 'hindi', 'thai']) assert.match(scripts, new RegExp(word), word);
});
