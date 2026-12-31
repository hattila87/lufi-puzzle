#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SEED,
  TOTAL_LEVELS,
  TIERS,
  generateAllLevels,
  validateAllLevels
} from './level_generator_core.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

function main() {
  const levels = generateAllLevels(SEED, TOTAL_LEVELS);
  const report = validateAllLevels(levels);

  console.log(`=== Lufi-Emelő pályagenerátor (seed=${SEED}) ===`);
  console.log(`Összes generált pálya: ${report.total}`);
  console.log(`Érvényes pályák:       ${report.validCount}`);
  console.log(`Hibás pályák:          ${report.invalidCount}`);
  console.log('Nehézségi sávok eloszlása:');
  for (const [tier, count] of Object.entries(report.tierCounts)) {
    console.log(`  - ${tier}: ${count} db`);
  }

  if (report.invalidCount > 0) {
    console.error('\nValidációs hibák:');
    for (const item of report.invalid.slice(0, 20)) {
      console.error(`  Pálya #${item.id} (${item.name}): ${item.errors.join('; ')}`);
    }
    process.exit(1);
  }

  const payload = {
    meta: {
      seed: SEED,
      count: levels.length,
      tiers: TIERS
    },
    levels
  };

  const jsonText = JSON.stringify(payload, null, 2) + '\n';
  const jsText = `// Automatikusan generált pályacsomag (seed=${SEED}, ${levels.length} pálya)\nwindow.LUFI_LEVEL_PACK = ${JSON.stringify(payload)};\n`;

  const outPaths = [
    { file: path.join(projectRoot, 'levels', 'levels.json'), content: jsonText },
    { file: path.join(projectRoot, 'www', 'levels', 'levels.json'), content: jsonText },
    { file: path.join(projectRoot, 'www', 'levels', 'levels.js'), content: jsText }
  ];

  for (const out of outPaths) {
    fs.mkdirSync(path.dirname(out.file), { recursive: true });
    fs.writeFileSync(out.file, out.content, 'utf8');
    console.log(`Kiírva: ${path.relative(projectRoot, out.file)} (${Buffer.byteLength(out.content, 'utf8')} bájt)`);
  }
}

main();
