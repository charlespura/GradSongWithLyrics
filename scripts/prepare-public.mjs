import { cpSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

// Keep the existing media and lyrics paths editable in their original folders.
mkdirSync('public', { recursive: true });
for (const folder of ['lyrics', 'video']) {
  cpSync(folder, `public/${folder}`, { recursive: true });
}
execFileSync(process.execPath, ['scripts/generate-firebase-config.mjs', '--out', 'public/firebase-config.json'], { stdio: 'inherit' });
