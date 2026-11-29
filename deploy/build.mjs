import { buildRelease } from '../engine/project.mjs';

try {
  console.log(buildRelease());
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
