import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const fail = (message) => failures.push(message);
// A checkout can omit the local comparisons. Only the public homepage is required.
const draftFiles = await readdir(join(root, 'drafts')).catch(error => {
  if (error.code === 'ENOENT') return [];
  throw error;
});
const drafts = draftFiles.map(file => 'drafts/' + file);
const documents = ['index.html', ...drafts.filter(file => file.endsWith('.html'))];
const pageIds = new Map();
const references = [];

async function readSource(file) {
  try { return await readFile(join(root, file), 'utf8'); }
  catch { fail('Unable to read ' + file + '.'); return null; }
}

for (const file of documents) {
  const path = join(root, file);
  const html = await readSource(file);
  if (html === null) continue;
  const report = message => fail(file + ': ' + message);
  if (!/<!doctype html>/i.test(html)) report('Missing HTML5 doctype.');
  if (!/<html\b[^>]*\blang=["'][^"']+["']/i.test(html)) report('The document needs a language.');
  if (!/<title>[^<]+<\/title>/i.test(html)) report('The document needs a title.');
  if (!/<meta\b[^>]*\bname=["']viewport["']/i.test(html)) report('The document needs a mobile viewport meta tag.');
  // The first-visit intro owns its own h1 while open, but starts hidden.
  const hiddenIntro = html.match(/<section\b(?=[^>]*\bid=["']portfolio-intro["'])(?=[^>]*\shidden(?=[\s=>]))[^>]*>[\s\S]*?<\/section>/i);
  const pageHeadingsHtml = hiddenIntro ? html.replace(hiddenIntro[0], '') : html;
  if ([...pageHeadingsHtml.matchAll(/<h1\b/gi)].length !== 1) report('Use exactly one primary h1 heading in the visible page.');
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=["'][^"']*["']/i.test(match[0])) report('Image is missing alt text: ' + match[0]);
  }
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
  pageIds.set(path, new Set(ids));
  if (pageIds.get(path).size !== ids.length) report('HTML has duplicate id attributes.');
  for (const match of html.matchAll(/\b(?:href|src|poster)=["']([^"']*)["']/g)) references.push([match[1], path]);
}

let checkedLinks = 0;
async function checkReference(reference, source) {
  if (/^(?:https?:|mailto:|tel:|data:|blob:)/i.test(reference)) return;
  if (reference.startsWith('//')) return;
  if (/^[a-z][a-z\d+.-]*:/i.test(reference)) {
    fail(`Unsupported URL scheme in ${source}: ${reference}`);
    return;
  }
  if (!reference || reference === '#') { fail(`Empty link in ${source}.`); return; }
  if (reference.startsWith('/')) { fail(`Use a relative path for GitHub Pages subpaths: ${reference}`); return; }
  const [beforeHash, hash] = reference.split('#');
  const pathname = beforeHash.split('?')[0];
  const destination = pathname ? resolve(dirname(source), decodeURIComponent(pathname)) : source;
  if (destination !== root && !destination.startsWith(root + sep)) { fail(`Path escapes project: ${reference}`); return; }
  try {
    const info = await stat(destination);
    if (!info.isFile()) { fail(`Link does not point to a file: ${reference}`); return; }
    checkedLinks++;
    if (hash && extname(destination) === '.html') {
      const targetIds = pageIds.get(destination);
      if (!targetIds?.has(decodeURIComponent(hash))) fail(`Missing anchor ${reference} in ${source}.`);
    }
  } catch { fail(`Missing local file: ${reference} (from ${source})`); }
}

for (const file of ['styles.css', ...drafts.filter(file => file.endsWith('.css'))]) {
  const path = join(root, file);
  const css = await readSource(file);
  if (css === null) continue;
  for (const match of css.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)) references.push([match[1], path]);
}
for (const [reference, source] of references) await checkReference(reference, source);

const scripts = [
  'script.js', 'assets/js/particle-mark.js', 'assets/js/entry-atmosphere.js', 'assets/js/theme.js',
  ...drafts.filter(file => file.endsWith('.js')),
  ...(await readdir(join(root, 'scripts'))).filter(file => file.endsWith('.mjs')).map(file => 'scripts/' + file),
];
for (const file of scripts) {
  const result = spawnSync(process.execPath, ['--check', join(root, file)], { encoding: 'utf8' });
  if (result.status !== 0) fail(`JavaScript syntax check failed: ${file}\n${result.stderr || result.error?.message || ''}`);
}

if (failures.length) {
  console.error(failures.map((message) => `- ${message}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked document metadata, image alt attributes, anchors, ${checkedLinks} local references, and ${scripts.length} JavaScript files.`);
}
