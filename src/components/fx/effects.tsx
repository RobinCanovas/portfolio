import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/** Words cycling in place with a vertical slide. */
export function RotatingWords({ words, interval = 2600, className = '' }: { words: string[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className={`relative inline-grid overflow-hidden align-bottom ${className}`}>
      {/* Invisible longest word reserves the width so the layout doesn't jump. */}
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {words.reduce((a, b) => (b.length > a.length ? b : a))}
      </span>
      {words.map((w, idx) => (
        <motion.span
          key={w}
          className="col-start-1 row-start-1"
          initial={false}
          animate={{ y: idx === i ? '0%' : idx === (i - 1 + words.length) % words.length ? '-110%' : '110%', opacity: idx === i ? 1 : 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden={idx !== i}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}

/** Elements running infinite CSS animations (see index.css). */
const LOOPING = '[data-art]';

/**
 * Energy saver: marks looping animations with `data-offscreen` while they are off screen,
 * and index.css pauses them. One observer for the whole page; new elements (route changes,
 * filtered cards) are picked up by a MutationObserver.
 */
export function usePauseOffscreen() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute('data-offscreen', !e.isIntersecting);
      },
      { rootMargin: '120px' },
    );
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(LOOPING).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver((records) => {
      // Stop observing removed elements so they can be garbage-collected.
      for (const r of records) {
        r.removedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          for (const el of [n, ...n.querySelectorAll(LOOPING)]) {
            if (seen.delete(el)) io.unobserve(el);
          }
        });
      }
      scan();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

