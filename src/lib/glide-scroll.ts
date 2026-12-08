const running = new WeakMap<HTMLElement, () => void>();
const INTERRUPTS = ["pointerdown", "touchstart", "wheel", "keydown"] as const;

/**
 * Eased horizontal scroll driven frame by frame. Native smooth scrolling fights mandatory scroll snapping on some
 * phones and stutters, so snapping is switched off for the length of the glide and handed back when it ends.
 * Any touch, wheel or key press ends the glide at once so the visitor always wins. Returns a cancel function.
 */
export function glideScrollTo(track: HTMLElement, left: number, duration = 850): () => void {
  running.get(track)?.();
  const from = track.scrollLeft;
  const distance = left - from;
  let frame = 0;
  let start = 0;
  const finish = () => {
    window.cancelAnimationFrame(frame);
    track.style.scrollSnapType = "";
    for (const name of INTERRUPTS) track.removeEventListener(name, finish);
    running.delete(track);
  };
  if (Math.abs(distance) < 1) return finish;
  const step = (now: number) => {
    start ||= now;
    const t = Math.min((now - start) / duration, 1);
    // easeInOutCubic: gentle start and gentle stop
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    track.scrollLeft = from + distance * eased;
    if (t < 1) frame = window.requestAnimationFrame(step);
    else finish();
  };
  track.style.scrollSnapType = "none";
  for (const name of INTERRUPTS) track.addEventListener(name, finish, { passive: true });
  running.set(track, finish);
  frame = window.requestAnimationFrame(step);
  return finish;
}
