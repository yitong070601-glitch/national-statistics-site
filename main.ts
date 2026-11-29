// China in Numbers — hand-in program for the make.fun "best national
// statistics site" bounty. Node 22, standard library only.
//
// What it does: copies the static site in app/ and the screenshots in
// screenshots/ into the output directory, then writes dossier.json — the
// summary the judge reads (screenshots, first-load files and bytes, and the
// source) — using the vendored make.fun library, which must be left as it is:
// the scorer requires dossier.json to be byte for byte what its own copy
// of that library writes.
//
// The site itself is plain static files in app/ (ES modules, CSS, no build
// step, nothing loaded over the network). Serve it locally to try it:
//
//   cd app && python3 -m http.server 8000
//
// and open http://localhost:8000. To run this hand-in outside the grader's
// container, point MAKEFUN_OUTPUT_DIR at an empty directory:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
const shotsDir = join(repoRoot, 'screenshots');
if (!existsSync(shotsDir)) throw new Error('screenshots/ is missing: take the site screenshots first');
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

// Caps taken from the scorer's reference gates: at most 4 screenshots, none
// over 256 KiB; app/ holds at most 993 files/directories and 16 MiB in total.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
