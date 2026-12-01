import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
for (const f of process.argv.slice(2)) {
  const d = await io.read(f); const r = d.getRoot();
  console.log(f, { nodes: r.listNodes().length, skins: r.listSkins().length, meshes: r.listMeshes().length,
    anims: r.listAnimations().map(a => { const t = a.listSamplers().flatMap(s => Array.from(s.getInput().getArray())); return [a.getName(), a.listChannels().length, Math.min(...t).toFixed(2) + '-' + Math.max(...t).toFixed(2)]; }) });
}
