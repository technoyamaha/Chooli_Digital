import { cp } from 'node:fs/promises';

await cp(new URL('../out/', import.meta.url), new URL('../../dist/homepage-v2/', import.meta.url), {
  recursive: true,
});
