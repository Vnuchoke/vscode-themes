import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const version = pkg.version;

fs.mkdirSync(distDir, { recursive: true });
const outVsix = path.join(distDir, `vnuchoke-themes-${version}.vsix`);

const vsceArgs = ['@vscode/vsce', 'package', '--no-dependencies', '--out', outVsix];
try {
  execFileSync('bunx', vsceArgs, { cwd: rootDir, stdio: 'inherit' });
} catch {
  execFileSync('npx', ['--yes', ...vsceArgs], { cwd: rootDir, stdio: 'inherit' });
}
console.log(`VS Code artifact ready: ${outVsix}`);
