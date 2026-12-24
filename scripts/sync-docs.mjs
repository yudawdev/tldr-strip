#!/usr/bin/env node
/**
 * Syncs canonical src/core/* into docs/core/* (for zero-build GitHub Pages)
 * and syncs CLI/core/examples into skills/tldr-strip/ (canonical Agent Skill bundle).
 */

import { cpSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// 1. Sync GitHub Pages core
const srcCore = resolve(root, 'src', 'core');
const docsCore = resolve(root, 'docs', 'core');
mkdirSync(docsCore, { recursive: true });
cpSync(srcCore, docsCore, { recursive: true });

// 2. Sync runtime code into canonical skills/tldr-strip/ (preserving skills/tldr-strip/SKILL.md)
const skillDir = resolve(root, 'skills', 'tldr-strip');
mkdirSync(skillDir, { recursive: true });
for (const sub of ['bin', 'src', 'examples']) {
  rmSync(resolve(skillDir, sub), { recursive: true, force: true });
  cpSync(resolve(root, sub), resolve(skillDir, sub), { recursive: true });
}
writeFileSync(
  resolve(skillDir, 'package.json'),
  JSON.stringify({ name: 'tldr-strip-skill', private: true, type: 'module' }, null, 2) + '\n',
  'utf8'
);

console.log('✓ Synced src/core -> docs/core');
console.log('✓ Synced bin/, src/, examples/ -> skills/tldr-strip/');
