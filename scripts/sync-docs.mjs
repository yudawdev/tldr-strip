#!/usr/bin/env node
/**
 * Syncs canonical src/core/* into docs/core/* (for zero-build GitHub Pages)
 * and builds the self-contained skills/tldr-strip/ bundle (for `npx skills add`).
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

// 2. Sync self-contained Agent Skill bundle (~35KB, excludes heavy docs/assets PNGs)
const skillDir = resolve(root, 'skills', 'tldr-strip');
rmSync(skillDir, { recursive: true, force: true });
mkdirSync(skillDir, { recursive: true });
cpSync(resolve(root, 'SKILL.md'), resolve(skillDir, 'SKILL.md'));
cpSync(resolve(root, 'bin'), resolve(skillDir, 'bin'), { recursive: true });
cpSync(resolve(root, 'src'), resolve(skillDir, 'src'), { recursive: true });
cpSync(resolve(root, 'examples'), resolve(skillDir, 'examples'), { recursive: true });
writeFileSync(
  resolve(skillDir, 'package.json'),
  JSON.stringify({ name: 'tldr-strip-skill', private: true, type: 'module' }, null, 2) + '\n',
  'utf8'
);

console.log('✓ Synced src/core -> docs/core');
console.log('✓ Synced self-contained bundle -> skills/tldr-strip/');
