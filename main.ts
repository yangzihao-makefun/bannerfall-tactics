// Bannerfall Tactics hand-in, for the tactics bounty.
// Play lives in game/index.html: a 10x8 grid, four blue
// units with distinct move and attack ranges, red raiders
// driven by a simple hunt-the-weakest AI, forest and hill
// terrain that bends defence and range, a turn order bar,
// and a banner tile that ends the battle either way.
// This script only stages the entry for the judge: it
// mirrors game/ and screenshots/ into the output folder
// and asks the vendored helper for dossier.json.
// Try it locally with MAKEFUN_OUTPUT_DIR=out node main.ts
// Revision: staging only; the battle is in the page.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  console.log('Bannerfall Tactics dossier written to ' + outDir);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('Bannerfall Tactics: no dossier written: ' + err.message);
  process.exitCode = 1;
}
