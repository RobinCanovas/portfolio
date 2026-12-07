import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import { useContent, useLang } from '../i18n';

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Portrait printed like a photograph in a report: a plain frame and a caption underneath.
 * On arrival the print is uncovered from the bottom up and settles to its size; then nothing moves.
 */
export function Portrait({ show = true }: { show?: boolean }) {
  const { t } = useLang();
  const { profile } = useContent();
  const [failed, setFailed] = useState(false);
  // Clip paths are not covered by MotionConfig's reducedMotion: skip the uncovering ourselves.
  const still = useReducedMotion();

  return (
    <figure className="relative mx-auto w-full max-w-[360px]">
      <motion.div
        initial={still ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={show ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1.2, delay: 0.2, ease }}
        className="overflow-hidden rounded-[3px] bg-paper-2 ring-1 ring-ink/10"
      >
        {failed ? (
          <div className="flex aspect-[4/5] items-center justify-center text-ink-4">
            <UserRound className="size-24" strokeWidth={1} aria-hidden="true" />
          </div>
        ) : (
          <motion.img
            src={profile.portrait}
            alt={t('portrait.alt', { name: profile.name })}
            onError={() => setFailed(true)}
            width={1200}
            height={1500}
            initial={still ? false : { scale: 1.08 }}
            animate={show ? { scale: 1 } : undefined}
            transition={{ duration: 1.6, delay: 0.2, ease }}
            className="aspect-[4/5] w-full object-cover saturate-[0.92]"
            fetchPriority="high"
          />
        )}
      </motion.div>

      <motion.figcaption
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : undefined}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-2.5"
      >
        <span className="font-serif text-[15px] text-ink-2 italic">{profile.title}</span>
        <span className="label shrink-0 text-ink-4">Paris</span>
      </motion.figcaption>
    </figure>
  );
}
