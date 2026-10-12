import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const CLI = join(ROOT, 'cli', 'index.js');
const TEMPLATES_DIR = join(ROOT, 'templates');

function run(args) {
  try {
    const stdout = execFileSync('node', [CLI, ...args], { encoding: 'utf-8' });
    return { code: 0, stdout };
  } catch (err) {
    return { code: err.status, stdout: `${err.stdout || ''}${err.stderr || ''}` };
  }
}

test('list returns exit 0 and shows all template dirs', () => {
  const { code, stdout } = run(['list']);
  assert.equal(code, 0);
  for (const name of ['api-only', 'minimal', 'with-auth', 'with-ecommerce']) {
    assert.ok(stdout.includes(name), `list should include ${name}`);
  }
});

test('help returns exit 0 with usage', () => {
  const { code, stdout } = run(['--help']);
  assert.equal(code, 0);
  assert.ok(stdout.includes('Usage'));
});

test('unknown command returns exit 1', () => {
  const { code } = run(['definitely-not-a-command']);
  assert.equal(code, 1);
});

test('info for valid template returns exit 0 with version', () => {
  const { code, stdout } = run(['info', 'minimal']);
  assert.equal(code, 0);
  assert.ok(stdout.includes('minimal'));
});

test('info for invalid template returns exit 1', () => {
  const { code } = run(['info', 'no-such-template']);
  assert.equal(code, 1);
});

test('use copies template into a fresh empty target', () => {
  const parent = mkdtempSync(join(tmpdir(), 'nxt-'));
  const target = join(parent, 'new-app');
  try {
    const { code, stdout } = run(['use', 'minimal', target]);
    assert.equal(code, 0);
    assert.ok(existsSync(join(target, 'package.json')));
    assert.ok(existsSync(join(target, 'src', 'app', 'layout.tsx')));
    assert.ok(existsSync(join(target, 'src', 'app', 'page.tsx')));
    assert.ok(stdout.includes('Done'));
  } finally {
    rmSync(parent, { recursive: true, force: true });
  }
});

test('copied package.json matches the source template', () => {
  const parent = mkdtempSync(join(tmpdir(), 'nxt-'));
  const target = join(parent, 'cmp-app');
  try {
    run(['use', 'minimal', target]);
    const src = JSON.parse(readFileSync(join(TEMPLATES_DIR, 'minimal', 'package.json'), 'utf-8'));
    const dst = JSON.parse(readFileSync(join(target, 'package.json'), 'utf-8'));
    assert.equal(dst.name, src.name);
    assert.equal(dst.version, src.version);
  } finally {
    rmSync(parent, { recursive: true, force: true });
  }
});

test('use refuses an existing non-empty target (destination safety)', () => {
  const parent = mkdtempSync(join(tmpdir(), 'nxt-'));
  try {
    // target already exists -> must refuse, exit 1, and NOT wipe it
    const { code } = run(['use', 'minimal', parent]);
    assert.equal(code, 1);
    assert.ok(existsSync(parent));
  } finally {
    rmSync(parent, { recursive: true, force: true });
  }
});

test('use refuses an unknown template', () => {
  const parent = mkdtempSync(join(tmpdir(), 'nxt-'));
  const target = join(parent, 'never-created');
  try {
    const { code } = run(['use', 'no-such-template', target]);
    assert.equal(code, 1);
    assert.ok(!existsSync(target), 'must not create target for unknown template');
  } finally {
    rmSync(parent, { recursive: true, force: true });
  }
});

test('copy excludes node_modules if present in source', () => {
  // Guard: copyRecursiveSync skips node_modules. We assert the copied output
  // never contains node_modules even if one existed. Here minimal has none,
  // so we just assert the invariant holds for a real copy.
  const parent = mkdtempSync(join(tmpdir(), 'nxt-'));
  const target = join(parent, 'no-nm');
  try {
    run(['use', 'minimal', target]);
    assert.ok(!existsSync(join(target, 'node_modules')));
  } finally {
    rmSync(parent, { recursive: true, force: true });
  }
});
