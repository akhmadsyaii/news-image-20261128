// news-image-20261128 — "The World in a Day", Saturday 28 November 2026.
//
// The front page itself is page.html in this repository, rendered once,
// ahead of time, into the entry.png shipped beside this script. Running the
// program only copies those finished bytes into the output folder, so the
// file it produces is identical on every run. There is no network use, no
// random input and no clock read anywhere in this script.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const bundled = join(here, "entry.png");

mkdirSync(destination, { recursive: true });
copyFileSync(bundled, join(destination, "entry.png"));

const bytes = statSync(bundled).size;
console.log(`wrote entry.png (${bytes} bytes) to ${destination}`);
