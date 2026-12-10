import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useLang } from '../../i18n';

/** Small "back to top" button; its hairline ring fills in as the page is read. */
export function BackToTop() {
  const { t } = useLang();
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 700));

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label={t('top')}
          title={t('top')}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed right-5 bottom-5 z-40 flex size-11 items-center justify-center rounded-full bg-card text-ink-2 transition-colors hover:text-ink sm:right-8 sm:bottom-8"
        >
          <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="24" cy="24" r="23" fill="none" stroke="var(--color-rule)" strokeWidth="1.5" />
            <motion.circle cx="24" cy="24" r="23" fill="none" stroke="var(--color-ink)" strokeWidth="1.5" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp className="relative size-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

const parisTime = () => new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' }).format(new Date());

/** Live local time in Paris, so visitors abroad know when I’m likely to answer. */
export function LocalTime() {
  const { t } = useLang();
  const [time, setTime] = useState(parisTime);
  useEffect(() => {
    const id = window.setInterval(() => setTime(parisTime()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2" title={t('footer.time')}>
      <span className="size-1.5 rounded-full bg-good" aria-hidden="true" />
      <span className="sr-only">{t('footer.time')}:</span>
      Paris · <time className="text-ink-2 tabular-nums">{time}</time>
    </span>
  );
}

/** One word of a pull quote: grey ink that darkens as the reader's eye reaches it. */
function InkWord({ word, progress, from, to }: { word: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [0.16, 1]);
  return <motion.span style={{ opacity }}>{word}</motion.span>;
}

/**
 * A sentence set apart like a pull quote in a printed article. As it scrolls through the page,
 * its words go from pale to full ink, one after the other, as if being read aloud.
 * With reduced motion it is simply printed.
 */
export function PullQuote({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={`relative pl-8 sm:pl-10 ${className}`}>
      <span aria-hidden="true" className="absolute top-0 left-0 font-serif text-[1.6em] leading-none text-accent">
        “
      </span>
      {still
        ? text
        : words.map((w, i) => (
            <span key={i}>
              <InkWord word={w} progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length} />
              {i < words.length - 1 && ' '}
            </span>
          ))}
    </p>
  );
}

/** A friendly note for the developers who open the console. */
export function greetDevelopers() {
  console.log(
    '%c Robin Canovas %c Hi, fellow developer! Try Ctrl K, or the Konami code (↑ ↑ ↓ ↓ ← → ← → B A).',
    'background:#1b1915;color:#f4f1ea;font-weight:600;padding:4px 8px;border-radius:4px',
    'color:#77705f;padding-left:6px',
  );
}
