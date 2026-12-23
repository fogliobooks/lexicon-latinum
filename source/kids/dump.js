// Prints the kids content as JSON: node source/kids/dump.js it
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '../..');
const KIDS = { langs: {}, lang(code, data) { this.langs[code] = data; } };
const code = process.argv[2] || 'it';
new Function('KIDS', fs.readFileSync(path.join(root, 'kids/content', code + '.js'), 'utf8'))(KIDS);
process.stdout.write(JSON.stringify(KIDS.langs[code]));
