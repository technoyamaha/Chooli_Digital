import { cp } from 'node:fs/promises';

await cp(new URL('../out/', import.meta.url), new URL('../../dist/homepage-new/', import.meta.url), {
  recursive: true,
});
