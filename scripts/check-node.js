#!/usr/bin/env node
const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 18 || (major === 18 && minor < 20)) {
  console.error('\n❌ Node.js >=18.20.8 necessário.');
  console.error('   Rode: nvm use 20\n');
  process.exit(1);
}
