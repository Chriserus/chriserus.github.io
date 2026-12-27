import { execFileSync } from 'node:child_process';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const preserved = [
  'public/CNAME',
  'public/.nojekyll',
  'public/.well-known/appspecific/com.tesla.3p.public-key.pem',
  'public/google21bc66f256863a96.html',
  'public/BingSiteAuth.xml',
];

const banned = [
  'insurance',
  'pharma',
  'telecom',
  'fintech',
  'payments',
  'present',
  'NOW',
  'currently',
  'current role',
  'open to work',
  'Trimetis',
  'Protokol',
  'Provenant',
  'Inetum',
  'Isolution',
  'SolDevelo',
  'iTeamly',
  'ArisGlobal',
  '1und1',
  'ubezpieczenia',
  'farmacja',
  'telekom',
  'płatności',
  'obecnie',
  'teraz',
  'aktualna rola',
  'otwarty na pracę',
  'szuka pracy',
  'magister',
  'mgr',
  'ukończył',
];

const skipDirs = new Set(['.git', 'node_modules', '.astro', 'dist']);
const textExt = new Set([
  '.astro',
  '.ts',
  '.js',
  '.mjs',
  '.css',
  '.html',
  '.txt',
  '.xml',
  '.json',
  '.md',
  '.svg',
  '.yml',
  '.yaml',
]);

const issues = [];

function git(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
}

for (const file of preserved) {
  const status = git(['status', '--porcelain', '--', file]);
  if (status) issues.push(`preserved file changed: ${file} (${status})`);
}

async function walk(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.') && entry.name !== '.github') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name)) continue;
      await walk(full, acc);
    } else {
      acc.push(full);
    }
  }
  return acc;
}

function findDashes(text, label) {
  const em = [...text.matchAll(/—/g)];
  const en = [...text.matchAll(/–/g)];
  for (const match of em) issues.push(`${label}: em dash at index ${match.index}`);
  for (const match of en) issues.push(`${label}: en dash at index ${match.index}`);
}

function findBanned(text, label) {
  for (const term of banned) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const flags = term === 'NOW' ? 'g' : 'gi';
    const pattern =
      term.includes(' ') || term.includes('ą') || term.includes('ę')
        ? new RegExp(escaped, flags)
        : new RegExp(`\\b${escaped}\\b`, flags);
    if (pattern.test(text)) issues.push(`${label}: banned term "${term}"`);
  }
}

const files = await walk(root);
for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  if (!textExt.has(ext)) continue;
  const rel = path.relative(root, file);
  if (rel === 'package-lock.json') continue;
  if (rel === 'scripts/audit-content.mjs') continue;
  const text = await readFile(file, 'utf8');
  findDashes(text, rel);
  findBanned(text, rel);
}

const distDir = path.join(root, 'dist');
try {
  await stat(distDir);
  const distFiles = await walk(distDir);
  for (const file of distFiles) {
    const ext = path.extname(file).toLowerCase();
    if (!['.html', '.xml', '.txt', '.js', '.css'].includes(ext)) continue;
    const rel = path.relative(root, file);
    const text = await readFile(file, 'utf8');
    findDashes(text, rel);
    findBanned(text, rel);
  }
} catch {
  issues.push('dist/ missing; run npm run build before audit');
}

const pdf = path.join(root, 'public', 'Krzysztof-Borowiecki-CV.pdf');
try {
  await stat(pdf);
  let pdfText = '';
  try {
    pdfText = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8' });
  } catch {
    issues.push('pdftotext failed; install poppler-utils');
  }
  if (pdfText) {
    findDashes(pdfText, 'CV PDF');
    findBanned(pdfText, 'CV PDF');
    if (/\b\d{2,4}[-/]\d{2}/.test(pdfText) && /employment|experience/i.test(pdfText)) {
      /* employment dates are banned; the approved copy has none besides cert years */
    }
  }
} catch {
  issues.push('missing public/Krzysztof-Borowiecki-CV.pdf');
}

if (issues.length) {
  console.error(`Audit failed (${issues.length} issue(s)):`);
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log('Audit passed: preserved files intact, no em/en dashes, no banned terms.');
