// Hands the Lantern site to the grader: app/ and screenshots/ are copied to the output
// directory, then dossier.json is written by the vendored make.fun library.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

export function outputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

export function handIn(directory: string): void {
  const appDir = join(here, 'app');
  if (!existsSync(join(appDir, 'index.html'))) {
    throw new Error('app/index.html is missing; the site cannot be handed in');
  }
  mkdirSync(directory, { recursive: true });
  cpSync(appDir, join(directory, 'app'), { recursive: true });
  const shots = join(directory, 'screenshots');
  mkdirSync(shots, { recursive: true });
  const localShots = join(here, 'screenshots');
  if (existsSync(localShots)) cpSync(localShots, shots, { recursive: true });
  writeFileSync(join(directory, 'dossier.json'), buildDossier(directory, dossierCaps));
  if (process.env.MAKEFUN_OUTPUT_DIR) console.log(`Lantern handed in to ${directory}`);
}

handIn(outputDirectory());
