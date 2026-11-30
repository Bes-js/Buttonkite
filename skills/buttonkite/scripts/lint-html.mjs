#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const luminance = (hex) => {
  const full = hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join('')}` : hex;
  const [r, g, b] = full.slice(1).match(/../g).map((c) => {
    const s = parseInt(c, 16) / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const text = (html) => {
  let prev;
  let out = html;
  do {
    prev = out;
    out = out.replace(/<[^>]+>/g, '');
  } while (out !== prev);
  return out.replace(/\s+/g, ' ').trim();
};
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'gi'))].map((m) => m[1]);
const has = (attrs, name) => new RegExp(`(^|\\s)${name}(\\s*=|\\s|$)`, 'i').test(attrs);
const attr = (attrs, name) => attrs.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(2).find((v) => v !== undefined);
const stripScriptAndStyle = (html) => {
  let prev;
  let next = html;
  do {
    prev = next;
    next = next.replace(/<(script|style)[\s\S]*?<\/\1>/gi, '');
  } while (next !== prev);
  return next;
};

// Static checks only: they find missing markup and obvious CSS problems, never prove a page is accessible or usable.
export function lintHtml(html) {
  const findings = [];
  const add = (id, severity, message, fix) => findings.push({ id, severity, message, fix });
  const style = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n') + [...html.matchAll(/style="([^"]*)"/gi)].map((m) => m[1]).join('\n');
  const body = stripScriptAndStyle(html);

  const root = tags(html, 'html')[0];
  if (!root || !has(root, 'lang')) add('lang', 'high', 'The html element has no lang attribute.', 'Add lang="en" (or the page language) to <html>.');
  const viewport = tags(html, 'meta').find((a) => /name\s*=\s*["']viewport/i.test(a));
  if (!viewport) add('viewport', 'high', 'No viewport meta tag.', 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.');
  else if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(viewport)) add('zoom-blocked', 'high', 'The viewport meta blocks pinch zoom.', 'Remove user-scalable=no and maximum-scale.');
  if (!/<title[^>]*>\s*\S/i.test(html)) add('title', 'medium', 'Missing or empty <title>.', 'Add a descriptive <title>.');
  if (!/<main\b/i.test(body)) add('main', 'medium', 'No <main> landmark.', 'Wrap the primary content in <main>.');

  const h1 = (body.match(/<h1\b/gi) ?? []).length;
  if (h1 !== 1) add('h1', 'medium', `Found ${h1} h1 elements.`, 'Use exactly one h1 per page.');
  const levels = [...body.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  if (levels.some((level, i) => i > 0 && level > levels[i - 1] + 1)) add('heading-order', 'low', 'Heading levels skip a step.', 'Do not jump from h2 to h4; keep levels sequential.');

  const imgs = tags(body, 'img');
  const noAlt = imgs.filter((a) => !has(a, 'alt')).length;
  if (noAlt) add('img-alt', 'high', `${noAlt} image(s) without alt.`, 'Add alt text, or alt="" for decorative images.');
  if (imgs.some((a) => !has(a, 'width') && !has(a, 'height') && !/aspect-ratio/i.test(style))) add('img-size', 'low', 'Images without width/height can shift the layout.', 'Set width and height attributes or aspect-ratio.');

  const labelsFor = new Set(tags(body, 'label').map((a) => attr(a, 'for')).filter(Boolean));
  const unlabeled = tags(body, '(?:input|select|textarea)').filter((a) => !/type\s*=\s*["']?(hidden|submit|button|reset|image)/i.test(a) && !has(a, 'aria-label') && !has(a, 'aria-labelledby') && !labelsFor.has(attr(a, 'id')) ).length;
  const wrapped = [...body.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/gi)].filter((m) => /<(input|select|textarea)\b/i.test(m[0])).length;
  if (unlabeled - wrapped > 0) add('form-label', 'high', `${unlabeled - wrapped} form control(s) without a label.`, 'Give every control a visible <label for> or wrap it in a label.');

  const buttons = [...body.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)];
  if (/<form\b/i.test(body) && buttons.some((m) => !has(m[1], 'type'))) add('button-type', 'medium', 'A <button> in the page has no type, so it submits forms by default.', 'Set type="button" or type="submit" explicitly.');
  if (buttons.some((m) => !text(m[2]) && !has(m[1], 'aria-label') && !has(m[1], 'aria-labelledby') && !/<img[^>]*alt=["'][^"']+/i.test(m[2]))) add('button-name', 'high', 'An icon-only button has no accessible name.', 'Add aria-label or visible text.');
  if ([...body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].some((m) => /^(click here|here|read more|more)$/i.test(text(m[2])))) add('link-text', 'low', 'A link says "click here" or "read more" with no context.', 'Make link text describe the destination.');
  if (tags(body, '(?:div|span)').some((a) => has(a, 'onclick') && !has(a, 'role') && !has(a, 'tabindex'))) add('click-div', 'high', 'A div or span has a click handler but no role or tabindex.', 'Use a <button> or <a> instead.');
  if (tags(body, '[a-z0-9]+').some((a) => Number(attr(a, 'tabindex')) > 0)) add('tabindex', 'medium', 'Positive tabindex found.', 'Use tabindex="0" or "-1" and fix DOM order instead.');
  if (tags(body, '(?:video|audio)').some((a) => has(a, 'autoplay') && !has(a, 'muted'))) add('autoplay', 'medium', 'Media autoplays with sound.', 'Add muted, provide controls, and a pause control for looping video.');
  if (tags(body, 'a').some((a) => /target\s*=\s*["']_blank/i.test(a) && !/noopener|noreferrer/i.test(a))) add('noopener', 'low', 'target="_blank" without rel="noopener".', 'Add rel="noopener".');

  if (/outline\s*:\s*(none|0)\b/i.test(style) && !/:focus-visible|:focus-within|:focus\s*\{[^}]*(outline|box-shadow)\s*:\s*(?!none)/i.test(style)) add('focus-outline', 'high', 'outline is removed with no replacement focus style.', 'Add a visible :focus-visible style (2px outline with offset).');
  if (/(animation|transition)\s*:/i.test(style) && !/prefers-reduced-motion/i.test(style)) add('reduced-motion', 'medium', 'Animations without a prefers-reduced-motion rule.', 'Add @media (prefers-reduced-motion: reduce) that removes or shortens motion.');
  if (/font-size\s*:\s*(\d+(\.\d+)?)px/gi.test(style) && [...style.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?)px/gi)].some((m) => Number(m[1]) < 12)) add('tiny-text', 'medium', 'Font size under 12px found.', 'Keep readable text at 14px or larger.');
  if (/\b(width|min-width)\s*:\s*\d{4,}px/i.test(style)) add('fixed-width', 'medium', 'A fixed pixel width of 1000px or more may overflow phones.', 'Use max-width with fluid units.');
  if (!/@media|@container|clamp\(|minmax\(|auto-fit|auto-fill|flex-wrap/i.test(style)) add('responsive', 'medium', 'No responsive technique found in the CSS.', 'Use fluid grids, clamp(), flex-wrap, or media queries.');

  for (const rule of style.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const fg = rule[2].match(/(?:^|[;\s])color\s*:\s*(#[0-9a-f]{3,6})\b/i)?.[1];
    const bg = rule[2].match(/background(?:-color)?\s*:\s*(#[0-9a-f]{3,6})\b/i)?.[1];
    if (fg && bg && [4, 7].includes(fg.length) && [4, 7].includes(bg.length)) {
      const ratio = contrast(fg, bg);
      if (ratio < 4.5) add('contrast', 'high', `${rule[1].trim()}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1.`, 'Reach 4.5:1 for body text (3:1 for large text and UI borders).');
    }
  }
  return findings;
}

export const score = (findings) => Math.max(0, 100 - findings.reduce((sum, f) => sum + ({ high: 12, medium: 6, low: 2 }[f.severity] ?? 0), 0));

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const files = args.filter((a) => !a.startsWith('--'));
  if (!files.length) {
    console.error('Usage: node lint-html.mjs <file.html> [more files] [--json]');
    process.exit(1);
  }
  let failed = false;
  for (const file of files) {
    const findings = lintHtml(readFileSync(file, 'utf8'));
    failed ||= findings.some((f) => f.severity === 'high');
    if (json) console.log(JSON.stringify({ file, score: score(findings), findings }));
    else console.log(`${file}: score ${score(findings)}/100, ${findings.length} finding(s)\n${findings.map((f) => `  [${f.severity}] ${f.id}: ${f.message} Fix: ${f.fix}`).join('\n')}`);
  }
  process.exitCode = failed ? 1 : 0;
}
