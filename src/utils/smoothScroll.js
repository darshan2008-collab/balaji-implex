/**
 * Smoothly scrolls to a target element by ID or selector with cubic ease-in-out
 * and accounts for the sticky 80px header height.
 */
export function smoothScrollTo(target, duration = 750) {
  const id = typeof target === 'string' ? target.replace(/^#/, '') : '';
  const element = document.getElementById(id);
  if (!element) return;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const headerOffset = 80;
  const startY = window.scrollY;
  const targetY =
    element.getBoundingClientRect().top + window.scrollY - headerOffset;
  const distance = targetY - startY;

  if (prefersReducedMotion || Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    return;
  }

  let startTime = null;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function step(timestamp) {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}
