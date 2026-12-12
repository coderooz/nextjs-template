/**
 * [File Info]
 * Name: template-invariants.test.js
 * Purpose: Guard test asserting dependency invariants and version consistency across all Next.js templates.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const ROOT = resolve(__filename, '..', '..');
const TEMPLATES_DIR = join(ROOT, 'templates');

function getTemplates() {
  return readdirSync(TEMPLATES_DIR).filter((name) => {
    const full = join(TEMPLATES_DIR, name);
    return statSync(full).isDirectory() && name !== '.gitkeep';
  });
}

test('all templates have pinned consistent TypeScript and React versions', () => {
  const templates = getTemplates();
  assert.ok(templates.length >= 4, `Expected at least 4 templates, found ${templates.length}`);

  const EXPECTED_TS = '^5.7.0';
  const EXPECTED_NEXT = '^16.0.0';
  const EXPECTED_REACT = '^19.0.0';

  for (const templateName of templates) {
    const pkgPath = join(TEMPLATES_DIR, templateName, 'package.json');
    assert.ok(existsSync(pkgPath), `Missing package.json in template ${templateName}`);

    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));

    // 1. TypeScript version invariant
    const tsVersion = pkg.devDependencies?.typescript;
    assert.equal(
      tsVersion,
      EXPECTED_TS,
      `Template ${templateName} has drifting TypeScript version: ${tsVersion} (expected ${EXPECTED_TS})`,
    );

    // 2. Next.js version invariant
    const nextVersion = pkg.dependencies?.next;
    assert.equal(
      nextVersion,
      EXPECTED_NEXT,
      `Template ${templateName} has drifting Next.js version: ${nextVersion} (expected ${EXPECTED_NEXT})`,
    );

    // 3. React version invariant
    const reactVersion = pkg.dependencies?.react;
    assert.equal(
      reactVersion,
      EXPECTED_REACT,
      `Template ${templateName} has drifting React version: ${reactVersion} (expected ${EXPECTED_REACT})`,
    );

    // 4. Required scripts invariant
    const scripts = ['dev', 'build', 'start', 'lint', 'typecheck'];
    for (const script of scripts) {
      assert.ok(
        pkg.scripts?.[script],
        `Template ${templateName} missing required script "${script}"`,
      );
    }
  }
});
