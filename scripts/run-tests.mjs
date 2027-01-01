import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const tests = readdirSync(root).filter(name => /^test-.*\.mjs$/.test(name)).sort();
let failed = 0;
for (const test of tests) {
  console.log('\n=== ' + test + ' ===');
  const r = spawnSync(process.execPath, [join(root, test)], { cwd: root, stdio: 'inherit' });
  if (r.status !== 0) {
    failed++;
    console.error(test + ' FAILED', r.error || r.signal || r.status);
  }
}
console.log('\nTest files: ' + tests.length + ', PASS: ' + (tests.length - failed) + ', FAIL: ' + failed);
process.exitCode = failed || !tests.length ? 1 : 0;
