// Fails the build when a home page lost the text the uptime monitors look for (#14).
// Without it a healthy site would raise a false alarm. See docs/monitoring.md.
import {readFile} from 'node:fs/promises';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const MARKER = 'livo-landing-online';
const buildDir = resolve(dirname(fileURLToPath(import.meta.url)), '../build');

for (const page of ['index.html', 'tr/index.html']) {
  const html = await readFile(resolve(buildDir, page), 'utf8');
  if (!html.includes(MARKER)) {
    console.error(`build/${page} has no "${MARKER}" text. The uptime monitors need it: docs/monitoring.md.`);
    process.exit(1);
  }
}
console.log(`Monitor text "${MARKER}" found in the en and tr home pages.`);
