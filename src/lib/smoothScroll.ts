import Lenis from 'lenis';

/**
 * Smooth, weighted scrolling (Lenis), the way a heavy sheet of paper slides.
 * Off for visitors who ask for reduced motion, and on touch screens (native scrolling stays).
 */
let lenis: Lenis | null = null;

export function startSmoothScroll(): () => void {
  if (typeof window === 'undefined' || lenis) return () => undefined;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return () => undefined;
  // Lenis needs ResizeObserver (missing in old browsers and in the test DOM): native scrolling then.
  if (typeof ResizeObserver === 'undefined') return () => undefined;
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
  // In-page links (#experience…) glide instead of jumping. Route links (#/projects/…) and links that
  // leave a detail page are left to the hash router.
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
    const hash = link?.getAttribute('href') ?? '';
    if (!lenis || hash.length < 2 || hash.startsWith('#/') || window.location.hash.startsWith('#/')) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    history.pushState(null, '', hash);
    lenis.scrollTo(target, { offset: hash === '#home' ? 0 : -80 });
  };
  document.addEventListener('click', onClick);
  let frame = 0;
  const raf = (time: number) => {
    lenis?.raf(time);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);
  return () => {
    cancelAnimationFrame(frame);
    document.removeEventListener('click', onClick);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scrolls to an element (or the top) through Lenis when it runs, natively otherwise. */
export function scrollToTarget(target: HTMLElement | number, immediate = false) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : -80, immediate });
    return;
  }
  const behavior = (immediate ? 'instant' : 'smooth') as ScrollBehavior;
  if (typeof target === 'number') window.scrollTo({ top: target, behavior });
  else target.scrollIntoView({ behavior, block: 'start' });
}

/** Freezes the page under a dialog, and lets it go again. */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}
