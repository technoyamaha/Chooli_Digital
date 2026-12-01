import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const d = await io.read('public/models/gus-new.glb');
const a = d.getRoot().listAnimations().find(x => x.getName() === 'Point');
for (const bone of ['LeftArm', 'RightArm', 'LeftForeArm', 'RightForeArm']) {
  const ch = a.listChannels().find(c => c.getTargetNode()?.getName() === bone && c.getTargetPath() === 'rotation');
  if (!ch) { console.log(bone, 'none'); continue; }
  const t = ch.getSampler().getInput().getArray(), v = ch.getSampler().getOutput().getArray();
  const q0 = [v[0], v[1], v[2], v[3]];
  const out = [];
  for (let i = 0; i < t.length; i += Math.max(1, Math.floor(t.length / 18))) {
    const dot = Math.abs(q0[0]*v[i*4]+q0[1]*v[i*4+1]+q0[2]*v[i*4+2]+q0[3]*v[i*4+3]);
    out.push(t[i].toFixed(2) + ':' + Math.round(2*Math.acos(Math.min(1,dot))*180/Math.PI));
  }
  console.log(bone, out.join(' '));
}
