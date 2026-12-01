// Adds Gus pointing (the "See Our Case Studies" button) to the web model as a "Point" clip.
//
//   node scripts/gus-point/add-point-clip.mjs [path/to/Point_out.glb]
//
// Source: the Meshy export Point_out.glb (same Gus, same SmartRig skeleton as
// gus-new.glb; one ~3.5 s "Point_out_3", made with Meshy Text to Motion, Motion Swift). Only its animation is used: the channels are copied
// onto public/models/gus-new.glb by bone name, so Gus is still loaded once for every scene.
// The hips are anchored to the model's own rest position so he points on the spot.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { statSync } from 'node:fs';

const SRC = process.argv[2] ?? 'public/models/Point_out.glb';
const MODEL = 'public/models/gus-new.glb';
const CLIP = 'Point';

await MeshoptEncoder.ready;
await MeshoptDecoder.ready;
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });

const src = await io.read(SRC);
const srcAnim = src.getRoot().listAnimations()[0];
if (!srcAnim) throw new Error(`no animation in ${SRC}`);

const doc = await io.read(MODEL);
const root = doc.getRoot();
root.listAnimations().filter((a) => a.getName() === CLIP).forEach((a) => a.dispose()); // re-runnable
const buffer = root.listBuffers()[0];
const nodes = new Map(root.listNodes().map((n) => [n.getName(), n]));

const anim = doc.createAnimation(CLIP);
let copied = 0;
let skipped = 0;
for (const ch of srcAnim.listChannels()) {
  const name = ch.getTargetNode()?.getName();
  const node = nodes.get(name);
  if (!node) {
    skipped++;
    continue;
  }
  const s = ch.getSampler();
  const times = Float32Array.from(s.getInput().getArray());
  const values = Float32Array.from(s.getOutput().getArray());
  const path = ch.getTargetPath();

  if (name === 'Hips' && path === 'translation') {
    // keep the small sway, but start from the model's own hip position
    const first = values.slice(0, 3);
    const rest = node.getTranslation();
    for (let i = 0; i < values.length; i += 3) for (let k = 0; k < 3; k++) values[i + k] += rest[k] - first[k];
  }

  const input = doc.createAccessor().setType('SCALAR').setArray(times).setBuffer(buffer);
  const output = doc.createAccessor().setType(s.getOutput().getType()).setArray(values).setBuffer(buffer);
  const sampler = doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation(s.getInterpolation());
  anim.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(node).setTargetPath(path).setSampler(sampler));
  copied++;
}

// gus-new.glb is already meshopt-compressed; EXT_meshopt_compression re-encodes on write. (No
// dedup/prune/meshopt transform here: @gltf-transform/functions pulls in sharp, which only
// installs for the platform node_modules was built on.)
await io.write(MODEL, doc);

console.log({
  clip: CLIP,
  channelsCopied: copied,
  channelsSkipped: skipped,
  clips: root.listAnimations().map((a) => a.getName()),
  glbBytes: statSync(MODEL).size,
});
