#!/usr/bin/env node
/**
 * Syncs canonical src/core/* ESM modules into docs/core/*
 * so GitHub Pages (/docs) stays 100% self-contained with zero build step.
 */

import { cpSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcCore = resolve(root, 'src', 'core');
const docsCore = resolve(root, 'docs', 'core');

mkdirSync(docsCore, { recursive: true });
cpSync(srcCore, docsCore, { recursive: true });
console.log('✓ Synced src/core -> docs/core');
