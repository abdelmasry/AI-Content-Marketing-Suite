import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const sourceDir = path.join(rootDir, 'frontend', 'dist');
const targetDir = path.join(rootDir, 'backend', 'public');
const sourceIndex = path.join(sourceDir, 'index.html');

if (!fs.existsSync(sourceIndex)) {
  console.error(`[prepare-static] Missing frontend build: ${sourceIndex}`);
  process.exit(1);
}

fs.rmSync(targetDir, { recursive: true, force: true });
fs.mkdirSync(targetDir, { recursive: true });
fs.cpSync(sourceDir, targetDir, { recursive: true });

console.log(`[prepare-static] Copied frontend build from ${sourceDir} to ${targetDir}`);
