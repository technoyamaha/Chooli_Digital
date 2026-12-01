import { Cache } from 'three';

/**
 * Downloads the intro's 3D models in parallel, as soon as the page starts, and reports real
 * byte progress for the loading screen (three's own loading manager only counts whole files, so
 * the fill used to sit still for the whole of each multi-MB download).
 *
 * Each finished file is put into three's file cache under the key FileLoader looks up
 * (`file:<url>`), so useGLTF picks it up instantly instead of downloading it again.
 */
export function preloadModels(urls: string[], onProgress: (share: number) => void): Promise<void> {
  Cache.enabled = true;
  const loaded = new Array<number>(urls.length).fill(0);
  const sizes = new Array<number>(urls.length).fill(0);
  const report = () => {
    const total = sizes.reduce((a, b) => a + b, 0);
    if (total > 0 && sizes.every((s) => s > 0)) onProgress(Math.min(1, loaded.reduce((a, b) => a + b, 0) / total));
    // a size is unknown: fall back to the share of finished files
    else onProgress(loaded.filter((l, i) => sizes[i] > 0 && l >= sizes[i]).length / urls.length);
  };

  const one = async (url: string, i: number) => {
    if (Cache.get(`file:${url}`)) {
      sizes[i] = loaded[i] = 1;
      return report();
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    const length = Number(res.headers.get('content-length')) || 0;
    let body: ArrayBuffer;
    if (res.body && length > 0) {
      sizes[i] = length;
      const reader = res.body.getReader();
      const chunks: Uint8Array[] = [];
      let got = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        got += value.length;
        loaded[i] = Math.min(got, length);
        report();
      }
      const all = new Uint8Array(got);
      let at = 0;
      for (const c of chunks) {
        all.set(c, at);
        at += c.length;
      }
      body = all.buffer;
    } else {
      body = await res.arrayBuffer();
    }
    sizes[i] = loaded[i] = sizes[i] || body.byteLength || 1;
    Cache.add(`file:${url}`, body);
    report();
  };

  return Promise.all(urls.map(one)).then(() => undefined);
}
