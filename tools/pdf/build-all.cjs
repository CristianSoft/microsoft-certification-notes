#!/usr/bin/env node
// Builds every PDF defined in ./configs (one per certification + the complete edition).
// Author: Engineer Verduga
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'configs');
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  console.log(`\n▸ ${file}`);
  execFileSync(process.execPath, [path.join(__dirname, 'build-pdf.cjs'), path.join(dir, file)], { stdio: 'inherit' });
}
