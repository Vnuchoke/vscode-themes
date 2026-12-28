import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const errors = [];

function check(cond, msg) {
  if (cond) console.log(`  PASS  ${msg}`);
  else {
    console.error(`  FAIL  ${msg}`);
    errors.push(msg);
  }
}

console.log('\n[1/2] package.json & theme JSON validation');
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const themes = pkg.contributes?.themes || [];
check(themes.length >= 1, `contributes.themes has ${themes.length} theme(s)`);
check(fs.existsSync(path.join(rootDir, 'icon.png')), 'icon.png exists');

const expectedVsixEntries = ['extension/package.json', 'extension/icon.png', 'extension/LICENSE.txt'];
for (const entry of themes) {
  const rel = entry.path.replace(/^\.\//, '');
  const full = path.join(rootDir, rel);
  if (!fs.existsSync(full)) {
    check(false, `Missing theme file: ${rel}`);
    continue;
  }
  try {
    const t = JSON.parse(fs.readFileSync(full, 'utf8'));
    check(Boolean(t.name && t.type && t.colors && t.tokenColors), `${rel} is valid VS Code theme JSON ("${t.name}")`);
    expectedVsixEntries.push(`extension/${rel}`);
  } catch (err) {
    check(false, `${rel} invalid JSON: ${err.message}`);
  }
}

console.log('\n[2/2] VSIX artifact validation');
const vsixPath = path.join(rootDir, 'dist', `vnuchoke-themes-${pkg.version}.vsix`);
if (!fs.existsSync(vsixPath)) {
  check(false, `Missing ${vsixPath}`);
} else {
  check(fs.statSync(vsixPath).size > 500, `dist/vnuchoke-themes-${pkg.version}.vsix exists`);
  try {
    const py = `
import sys, zipfile
p = sys.argv[1]
expected = sys.argv[2:]
with zipfile.ZipFile(p) as zf:
    names = zf.namelist()
    for e in expected:
        assert e in names or e.replace('.txt', '') in names, f'Missing {e} in {p} (got {names})'
`;
    execFileSync('python', ['-c', py, vsixPath, ...expectedVsixEntries]);
    check(true, 'VSIX entries verified');
  } catch (err) {
    check(false, `VSIX check failed: ${err.message}`);
  }
}

console.log('\n================================');
if (errors.length === 0) {
  console.log('ALL CHECKS PASSED');
  process.exit(0);
} else {
  console.error(`FAILED: ${errors.length} error(s)`);
  process.exit(1);
}
