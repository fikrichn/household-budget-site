// Program entri Dompet Keluarga (Node 22, pustaka standar saja).
//
// Situsnya ada di app/ — berkas statis biasa yang dibuka peramban dari
// app/index.html, tanpa build step dan tanpa permintaan jaringan. Program ini
// menyerahkan situs itu: menyalin app/ dan screenshots/ dari samping berkas ini
// ke /output, lalu menulis /output/dossier.json dengan buildDossier dari
// vendor/makefun-frontend.ts (salinan kit yang tidak diubah).
//
// Di luar kontainer grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas-batas yang dipakai buildDossier, sama dengan yang dipakai scorer:
// teks dossier paling banyak 163.840 byte, paling banyak 4 screenshot dan
// masing-masing paling banyak 256 KiB, app/ paling banyak 993 berkas/direktori
// dan 16 MiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
