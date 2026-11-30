/**
 * Shared state for the footer farewell, between the DOM (word, ring, observers) and the 3D Gus.
 */
type Listener = () => void;

export const farewellState = {
  /** performance.now() when Gus should start walking in (-1 = waiting for the footer) */
  walkAt: -1,
  /** Gus's centre as a share of the band's width (1+ = still off the right edge) */
  x: 1.1,
  /** true once he has stopped and turned to the visitor */
  arrived: false,
  /** the "Scroll to top" ring is hovered / focused */
  hover: false,
  /** performance.now() of the last "Scroll to top" click (-1 = none) */
  jumpAt: -1,
  listeners: new Set<Listener>(),
  emit() {
    this.listeners.forEach((l) => l());
  },
  subscribe(l: Listener) {
    this.listeners.add(l);
    return () => {
      this.listeners.delete(l);
    };
  },
};
