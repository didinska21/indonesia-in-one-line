const { mkdirSync, writeFileSync } = require('node:fs');

const line = 'On Komodo\'s Pink Beach, Indonesia, even the sand stuck to your wet ankles is pink. Make that your next beach day. Book now.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
