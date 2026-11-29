import { createHash } from 'node:crypto';
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));
const skill = 'skills/buttonkite';
const pluginManifests = ['.claude-plugin/plugin.json', '.codex-plugin/plugin.json', '.cursor-plugin/plugin.json'];
const hostFiles = [...pluginManifests, '.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json', 'README.md', 'agents', 'commands', skill];
const read = (path) => readFileSync(join(root, path), 'utf8');
const readJson = (path) => JSON.parse(read(path));
const packageInfo = readJson('package.json');
const workflows = readJson('.blocks/workflows.json');

function requireCondition(condition, message) {
  if (!condition) throw new Error(message);
}

function frontmatter(file) {
  const match = read(file).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/);
  requireCondition(match, `Missing frontmatter in ${file}`);
  const [identity, metadataBlock, extraBlock] = match[1].split(/\r?\nmetadata:\r?\n/);
  const entries = identity.split(/\r?\n/).map((line) => line.match(/^(name|description): (.+)$/));
  requireCondition(entries.length === 2 && entries.every(Boolean), `Expected name and description in ${file}`);
  const metadata = Object.fromEntries(entries.map((entry) => [entry[1], entry[2]]));
  requireCondition(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(metadata.name) && metadata.name.length <= 64, `Invalid name in ${file}`);
  requireCondition(metadata.description?.trim() && metadata.description.length <= 1024, `Invalid description in ${file}`);
  requireCondition(!/:\s|\s#/.test(metadata.description), `Use a plain YAML description in ${file}`);
  requireCondition(match[2].trim(), `Empty instructions in ${file}`);
  const attribution = metadataBlock?.match(/^  author: ([^\r\n]+)\r?\n  author-url: (https:\/\/\S+)$/);
  requireCondition(extraBlock === undefined && (metadataBlock === undefined || attribution), `Invalid author metadata in ${file}`);
  const author = attribution ? { name: attribution[1], url: attribution[2] } : undefined;
  return { ...metadata, author, body: match[2].trim() };
}

function title(id) {
  return id[0].toUpperCase() + id.slice(1);
}

function referenceLink(id) {
  const path = `${id}.md`;
  const heading = read(`${skill}/references/${path}`).match(/^# (.+)$/m)?.[1];
  requireCondition(heading, `Missing heading in ${path}`);
  return `[${heading}](${path})`;
}

export function workflowPlan(mode) {
  const workflow = Object.hasOwn(workflows, mode) && workflows[mode];
  requireCondition(workflow, `Unknown workflow ${mode ?? ''}. Choose ${Object.keys(workflows).join(', ')}.`);
  requireCondition(workflow.description?.trim() && workflow.steps?.length && workflow.references?.length, `Incomplete ${mode} workflow`);
  const steps = workflow.steps.map((step, index) => `${index + 1}. ${step}`).join('\n');
  return { mode, description: workflow.description, steps, references: workflow.references.map(referenceLink) };
}

function generatedFiles() {
  const files = new Map();
  const sections = [];
  for (const mode of Object.keys(workflows)) {
    const { description, steps, references } = workflowPlan(mode);
    const links = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(references);
    sections.push(`## ${title(mode)}\n\n${description}\n\n${steps}\n\nUse the task-specific reference from SKILL.md. Default to ${links} when it fits the task.`);
    const name = `frontend-${mode}`;
    files.set(`commands/${name}.md`, `---\nname: ${name}\ndescription: ${description}\n---\n\nUse the [buttonkite skill](../${skill}/SKILL.md) bundled with this plugin. Apply the ${mode} workflow to the request accompanying this command.\n\n${steps}\n`);
  }
  files.set(`${skill}/references/workflows.md`, `# Workflows\n\nUse the scope that matches the request and load only the references needed for the change.\n\n${sections.join('\n\n')}\n`);
  for (const file of readdirSync(join(root, 'agents')).filter((name) => name.endsWith('.md')).sort()) {
    const { name, description, body } = frontmatter(`agents/${file}`);
    requireCondition(file === `${name}.md`, `Agent name differs from filename in ${file}`);
    files.set(`.codex/agents/${name}.toml`, `name = ${JSON.stringify(name)}\ndescription = ${JSON.stringify(description)}\ndeveloper_instructions = ${JSON.stringify(body)}\n`);
  }
  return files;
}

export function generate() {
  const files = generatedFiles();
  for (const [file, contents] of files) {
    const path = join(root, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, contents);
  }
  return files.size;
}

export function check() {
  const { name, body, author } = frontmatter(`${skill}/SKILL.md`);
  requireCondition(name === packageInfo.name, 'Skill and package identities differ');
  requireCondition(author && author.name === packageInfo.author.name && author.url === packageInfo.author.url, 'Skill and package authors differ');
  requireCondition(body.split('\n').length < 500, 'Keep core guidance under 500 lines');
  const references = [...new Set(body.match(/references\/[a-z-]+\.md/g))].sort();
  const actual = readdirSync(join(root, skill, 'references')).filter((file) => file.endsWith('.md')).sort();
  requireCondition(JSON.stringify(references) === JSON.stringify(actual.map((file) => `references/${file}`)), 'Core skill must link to each bundled reference');

  for (const file of pluginManifests) {
    const manifest = readJson(file);
    requireCondition(manifest.name === name && manifest.version === packageInfo.version && manifest.description?.trim(), `Invalid name, version, or description in ${file}`);
    const expectsAuthorUrl = file !== '.cursor-plugin/plugin.json';
    requireCondition(manifest.author?.name === author.name && (!expectsAuthorUrl || manifest.author.url === author.url), `Invalid author in ${file}`);
    for (const field of ['skills', 'agents', 'commands']) {
      const path = manifest[field];
      if (path === undefined) continue;
      requireCondition(path === `./${field}/` && existsSync(join(root, path)), `Invalid ${field} path in ${file}`);
    }
  }

  for (const [file, contents] of generatedFiles()) {
    requireCondition(existsSync(join(root, file)) && read(file) === contents, `${file} is missing or stale. Run npm run generate.`);
  }
  const claudeMarketplace = readJson('.claude-plugin/marketplace.json');
  const claudeEntry = claudeMarketplace.plugins[0];
  const codexEntry = readJson('.agents/plugins/marketplace.json').plugins[0];
  requireCondition(claudeEntry.name === name && claudeEntry.source === './', 'Invalid Claude marketplace entry');
  requireCondition(claudeMarketplace.owner?.name === author.name, 'Invalid Claude marketplace owner');
  requireCondition(codexEntry.name === name && codexEntry.source.source === 'local' && codexEntry.source.path === './', 'Invalid Codex marketplace entry');
  requireCondition(read(`${skill}/agents/openai.yaml`).includes(`$${name}`), 'Codex skill picker must name the skill');
  return { name, version: packageInfo.version, author, references: references.length, workflows: Object.keys(workflows).length };
}

function inventory(directory, current = directory) {
  return readdirSync(current).sort().flatMap((name) => {
    const path = join(current, name);
    const entry = lstatSync(path);
    if (entry.isDirectory()) return inventory(directory, path);
    requireCondition(entry.isFile(), `Unexpected release entry ${path}`);
    return [{ path: relative(directory, path).split(sep).join('/'), sha256: createHash('sha256').update(readFileSync(path)).digest('hex') }];
  });
}

export function buildRelease(destination = join(root, 'dist')) {
  const { name, version, author } = check();
  const output = resolve(destination);
  mkdirSync(output, { recursive: true });
  const stage = mkdtempSync(join(output, '.build-'));
  const copy = (source, target) => cpSync(join(root, source), join(stage, target), {
    recursive: true,
    filter: (path) => !relative(root, path).split(sep).includes('.DS_Store'),
  });

  try {
    copy(skill, `portable/${name}`);
    copy('.codex/agents', 'codex-project/.codex/agents');
    for (const file of hostFiles) copy(file, `plugin/${file}`);
    const files = inventory(stage);
    const digest = createHash('sha256').update(JSON.stringify(files)).digest('hex');
    const bundle = join(output, `${name}-${version}-${digest.slice(0, 12)}`);
    writeFileSync(join(stage, 'release.json'), `${JSON.stringify({ name, version, author, digest, files }, null, 2)}\n`);
    try {
      renameSync(stage, bundle);
    } catch (error) {
      if (!existsSync(bundle)) throw error;
      requireCondition(JSON.stringify(inventory(bundle)) === JSON.stringify(inventory(stage)), `Existing release differs from generated files at ${bundle}`);
    }
    return bundle;
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}
