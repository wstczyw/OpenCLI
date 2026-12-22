import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Tests load `@jackwener/opencli/*` through the package exports, which point at dist/.
// CI compiles it only on Linux, so build it here when it is missing.
export default function setup(): void {
  const root = fileURLToPath(new URL('..', import.meta.url));
  if (existsSync(`${root}/dist/src/registry-api.js`)) return;
  execFileSync(process.execPath, [`${root}/node_modules/typescript/bin/tsc`, '--build', '--force'], {
    cwd: root,
    stdio: 'inherit',
  });
}
