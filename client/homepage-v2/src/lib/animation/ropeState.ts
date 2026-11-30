/**
 * Shared between the How We Work timeline (writes on every scroll frame) and the climbing Gus
 * (reads per frame): how far the orange line has filled, in px. `version` changes on every write
 * so the 3D view only redraws when something moved.
 */
export const ropeState = { distance: 0, version: 0 };
