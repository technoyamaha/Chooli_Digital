// Adds Gus's climb-down motion to the web model as a "RopeDown" clip.
//
//   node scripts/gus-rope/add-rope-clip.mjs [path/to/gus-rope-down.glb]
//
// Source: the Meshy export gus-rope-down.glb (same Gus, same SmartRig skeleton as gus-new.glb;
// one ~3 s hand-over-hand climb down, no rope). Only its animation is used: the channels are
// copied onto public/models/gus-new.glb by bone name, so Gus is loaded once for every scene.
// The clip's own descent (the hips drop ~3.4 m) is removed, so he climbs on the spot - the
// How We Work timeline moves him down the line with the scroll instead.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { statSync } from 'node:fs';

const SRC = process.argv[2] ?? 'public/models/gus-rope-down.glb';
const MODEL = 'public/models/gus-new.glb';
const CLIP = 'RopeDown';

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
    // climb on the spot: take away the overall drift from first to last frame on every axis,
    // keeping the small sway and the bob of each pull; then anchor the clip to the model's own
    // hip height (the source starts ~4 m up its imagined rope)
    const n = values.length / 3;
    const first = values.slice(0, 3);
    const last = values.slice(-3);
    const rest = node.getTranslation();
    for (let i = 0; i < n; i++) {
      const t = n > 1 ? i / (n - 1) : 0;
      for (let k = 0; k < 3; k++) values[i * 3 + k] += -(last[k] - first[k]) * t - first[k] + rest[k];
    }
  }

  const input = doc.createAccessor().setType('SCALAR').setArray(times).setBuffer(buffer);
  const output = doc
    .createAccessor()
    .setType(s.getOutput().getType())
    .setArray(values)
    .setBuffer(buffer);
  const sampler = doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation(s.getInterpolation());
  anim.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(node).setTargetPath(path).setSampler(sampler));
  copied++;
}

await doc.transform(dedup(), prune({ keepAttributes: true }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
await io.write(MODEL, doc);

console.log({
  clip: CLIP,
  channelsCopied: copied,
  channelsSkipped: skipped,
  clips: root.listAnimations().map((a) => a.getName()),
  glbBytes: statSync(MODEL).size,
});
