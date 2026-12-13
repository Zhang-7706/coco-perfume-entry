// Coco Mademoiselle copycat, kitchen-table edition.
//
// A home dupe built purely from the published note pyramid:
// citrus up top (bergamot, sweet orange), a rose-and-jasmine heart
// softened with lychee, and a patchouli / vetiver / vanilla / musk
// base. Everything is measured in drops, mixed in a roller bottle,
// and finished with a patch-test reminder.
//
// The contest gate takes UTF-8 text between 1 and 800 characters and
// refuses blank output, so the recipe is length-checked before any
// file is written.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE_TEXT = "Mademoiselle-at-home (10 ml): in a dark glass roller, add 6 ml perfumer's alcohol or vodka, then 12 drops bergamot, 8 sweet orange, 10 jasmine, 6 rose, 3 lychee fragrance oil, 5 patchouli, 3 vetiver, 4 vanilla, 4 white musk. Rest 48 hours, shake, top with 4 ml distilled water. Spray once: citrus sparkle first, rose-jasmine heart, warm patchouli-vanilla dry-down. Patch-test first.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 800;
const OUTPUT_FILENAME = 'entry.txt';

function looksBlank(text: string): boolean {
  // Whitespace-only recipes count as empty for the gate.
  return text.trim().length === 0;
}

function assertGateAccepts(text: string): void {
  const tooShort = text.length < GATE_MIN_CHARS;
  const tooLong = text.length > GATE_MAX_CHARS;
  const blank = looksBlank(text);
  if (tooShort || tooLong || blank) {
    throw new Error(
      `recipe runs ${text.length} characters; the gate wants ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} non-blank`,
    );
  }
}

function writeRecipeInto(folder: string): void {
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, OUTPUT_FILENAME), RECIPE_TEXT, 'utf8');
}

function primaryFolder(): string {
  // The grader points MAKEFUN_OUTPUT_DIR at its mount; /output is the
  // documented fallback when the variable is absent.
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function main(): void {
  assertGateAccepts(RECIPE_TEXT);

  const target = primaryFolder();
  writeRecipeInto(target);

  // Leave a twin copy in ./output as well, unless that already is the
  // target. A failure here is harmless: the mounted folder counts.
  if (target !== 'output') {
    try {
      writeRecipeInto('output');
    } catch {
      // best effort only
    }
  }
}

main();
