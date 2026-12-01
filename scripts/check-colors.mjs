import fs from 'node:fs';
import path from 'node:path';

const HEX_RE = /#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/;
const FUNC_RE = /\b(?:rgb|rgba|hsl|hsla)\s*\(\s*\d/i;

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full));
    } else if (/\.(css|js|jsx|mjs|html)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const errors = [];
for (const file of walk('src')) {
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
  if (rel === 'src/styles/tokens.css') continue;

  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return;
    if (HEX_RE.test(line) || FUNC_RE.test(line)) {
      errors.push(`${rel}:${idx + 1} -> ${trimmed}`);
    }
  });
}

if (errors.length > 0) {
  console.error(`Gagal: Ditemukan ${errors.length} pelanggaran warna mentah:`);
  errors.forEach((e) => console.error(`  ${e}`));
  process.exit(1);
}

console.log('OK');
