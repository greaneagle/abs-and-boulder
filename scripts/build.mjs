import { access, readFile } from 'node:fs/promises';
for (const file of ['dist/index.html','dist/app.js','dist/styles.css','dist/sw.js','dist/manifest.webmanifest','.openai/hosting.json']) await access(file);
const manifest=JSON.parse(await readFile('dist/manifest.webmanifest','utf8'));
if(manifest.display!=='standalone'||!manifest.start_url) throw new Error('Invalid PWA manifest');
console.log('Static PWA ready in dist/');
