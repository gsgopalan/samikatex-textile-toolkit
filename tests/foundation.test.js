import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
test('foundation declares ES modules and native tests', async () => {
 const pkg = JSON.parse(await read('package.json'));
 assert.equal(pkg.type, 'module');
 assert.equal(pkg.scripts.test, 'node --test');
});
test('preview explicitly states calculators are not available', async () => {
 assert.match(await read('index.html'), /No calculators are available/);
});
