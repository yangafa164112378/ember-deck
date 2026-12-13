// Ember Deck — hand-in program for the make.fun roguelike deckbuilder bounty.
//
// Copies game/ and screenshots/ from beside this file into the output
// directory (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it),
// then writes dossier.json there using buildDossier from the kit's
// vendor/makefun-game.ts. Exits non-zero with a clear report if the
// dossier builder refuses the entry.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const part of ['game', 'screenshots']) {
  const src = join(here, part);
  if (!existsSync(src)) {
    console.error(`ember-deck: missing ${part}/ beside main.ts — cannot hand in.`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
for (const part of ['game', 'screenshots']) {
  cpSync(join(here, part), join(outDir, part), { recursive: true });
  console.log(`ember-deck: copied ${part}/ -> ${join(outDir, part)}`);
}

try {
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  const bytes = typeof dossier === 'string'
    ? Buffer.byteLength(dossier)
    : (dossier as Uint8Array).byteLength;
  console.log(`ember-deck: wrote dossier.json (${bytes} bytes) to ${outDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`ember-deck: dossier refused (${err.limit ?? 'no limit named'}): ${err.message}`);
  } else {
    console.error('ember-deck: dossier build failed:', err);
  }
  process.exit(1);
}
