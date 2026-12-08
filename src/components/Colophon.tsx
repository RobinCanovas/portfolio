import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useContent, useLang } from '../i18n';
import { LocalTime } from './fx/Extras';
import { DrawnRule, MaskedWords } from './ui';

/**
 * The colophon closing the page, like the last page of a printed report: a line inviting the next
 * chapter and a way to write, then the small print.
 */
export function Colophon({ onPalette }: { onPalette: () => void }) {
  const { t } = useLang();
  const { profile, links } = useContent();

  return (
    <footer className="overflow-hidden pt-16 pb-8 sm:pt-20">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="mx-auto max-w-6xl px-4 sm:px-6">
        <DrawnRule className="bg-ink/80" />
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-6">
          <p className="label text-ink-3">{t('footer.kicker')}</p>
          <span className="label text-ink-3">
            <LocalTime />
          </span>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="max-w-xl font-serif text-3xl leading-[1.15] font-[350] tracking-[-0.02em] text-ink italic sm:text-[2.6rem]">
            <MaskedWords text={t('footer.lead')} stagger={0.04} />
          </p>
          <a href={`mailto:${links.email}`} className="group inline-flex items-center gap-2 self-end text-lg text-ink">
            <span className="link-ink">{t('footer.write')}</span>
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-ink/10 pt-5 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name} · {t('footer.built')}
          </span>
          <button type="button" onClick={onPalette} className="link-ink self-start font-mono hover:text-ink-2 sm:self-auto">
            Ctrl K
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
