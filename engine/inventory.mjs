import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export function inventory(directory, { skip = () => false } = {}) {
  function scan(current) {
    return readdirSync(current).sort().flatMap((name) => {
      const entry = join(current, name);
      const path = relative(directory, entry).split(sep).join('/');
      if (skip(path, name)) return [];

      const info = lstatSync(entry);
      if (info.isDirectory()) return scan(entry);
      if (!info.isFile()) throw new Error(`Unexpected file type at ${entry}`);
      return [{ path, sha256: createHash('sha256').update(readFileSync(entry)).digest('hex') }];
    });
  }
  return scan(directory);
}
