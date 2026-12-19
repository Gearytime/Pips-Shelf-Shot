// Copies the game's files into www/, the folder Capacitor packs into the
// iPhone and Android apps. The website itself is served straight from the
// repository root by GitHub Pages and doesn't use this.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const files = ['index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'fonts'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of files) cpSync(f, `www/${f}`, { recursive: true });
console.log(`Copied ${files.length} items into www/`);
