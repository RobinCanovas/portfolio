import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock, PlayCircle } from 'lucide-react';
import { useContent, useLang } from '../i18n';
import { href } from '../router';
import type { Domain } from '../types';
import { DomainIcon } from './DomainIcon';
import { ProjectVisual } from './ProjectVisual';
import { Badge, CompanyLogo, Section } from './ui';

interface Props {
  filter: Domain | 'All';
  onFilter: (domain: Domain | 'All') => void;
}

export function Projects({ filter, onFilter }: Props) {
  const { t, lang } = useLang();
  const c = useContent();
  // Featured projects first, in the order of the data; then the rest grouped by field, in the order of c.domains.
  const visible = useMemo(() => {
    if (filter !== 'All') return c.projects.filter((p) => p.domain === filter);
    const rank = (d: Domain) => c.domains.indexOf(d);
    const key = (p: (typeof c.projects)[number]) => (p.featured ? -1 : rank(p.domain));
    return [...c.projects].sort((a, b) => key(a) - key(b));
  }, [filter, c.projects, c.domains]);
  const allLabel = lang === 'fr' ? 'Tous' : 'All';
  // Hovering (or focusing) a card tells its illustration's story again.
  const [replays, setReplays] = useState<Record<string, number>>({});
  const replay = (id: string) => setReplays((r) => ({ ...r, [id]: (r[id] ?? 0) + 1 }));

  return (
    <Section id="projects" eyebrow={t('section.projects')} title={t('section.projects.title')}>
      <div role="toolbar" aria-label={t('proj.filter')} className="-mx-4 mb-8 flex gap-x-5 gap-y-1 overflow-x-auto border-b border-ink/10 px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {(['All', ...c.domains] as const).map((domain) => {
          const count = domain === 'All' ? c.projects.length : c.projects.filter((p) => p.domain === domain).length;
          const on = filter === domain;
          return (
            <button
              key={domain}
              type="button"
              aria-pressed={on}
              onClick={() => onFilter(domain)}
              className={`inline-flex shrink-0 items-center gap-2 border-b px-1 py-1.5 text-sm transition-colors duration-200 ${
                on ? 'border-navy font-medium text-navy' : 'border-transparent text-ink-3 hover:text-ink'
              }`}
            >
              <DomainIcon domain={domain} className="size-3.5" />
              {domain === 'All' ? allLabel : t(`domain.${domain}`)} <span className="text-ink-4">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => {
            const exp = p.experienceId ? c.findExperience(p.experienceId) : undefined;
            return (
              <motion.li
                key={p.id}
                id={`project-${p.id}`}
                layout
                // Cards come up as they scroll into view, a beat apart across a row.
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: (i % 3) * 0.07, ease: [0.16, 1, 0.3, 1] } }}
                viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ layout: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
                className="flex min-w-0"
              >
                <a
                  href={href.project(p.id)}
                  onPointerEnter={() => replay(p.id)}
                  onFocus={() => replay(p.id)}
                  className="panel group relative flex w-full flex-col overflow-hidden rounded-md p-5 transition-[border-color,translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-ink/30 hover:shadow-[0_18px_36px_-28px_rgb(27_25_21/0.45)]"
                >
                  <div className="-mx-5 -mt-5 mb-4 aspect-[2.3/1] overflow-hidden border-b border-ink/10">
                    <ProjectVisual id={p.id} replay={replays[p.id]} className="size-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] motion-reduce:group-hover:scale-100" />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      {exp && <CompanyLogo company={exp.company} size={24} />}
                      <span className="label truncate text-ink-3">{p.context}</span>
                    </span>
                    {p.confidential ? (
                      <Lock className="size-4 shrink-0 text-ochre" aria-label={t('exp.confidential')} />
                    ) : (
                      p.featured && <Badge active>{t('proj.featured')}</Badge>
                    )}
                  </div>
                  <h3 className="mt-3 font-serif text-2xl leading-[1.15] text-ink transition-colors duration-200 group-hover:text-accent">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{p.description}</p>

                  {p.outcome[0] && (
                    <p className="mt-4 border-l-2 border-accent/70 pl-3 text-[13px] leading-snug text-ink">
                      <span className="mb-0.5 block label text-accent">{t('page.result')}</span>
                      {p.outcome[0]}
                    </p>
                  )}

                  <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                    {p.stack.map((tech) => (
                      <Badge key={tech}>
                        {c.tech(tech)}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-4 text-xs">
                    {p.demo ? (
                      <span className="inline-flex items-center gap-1.5 text-good">
                        <PlayCircle className="size-4" strokeWidth={1.75} aria-hidden="true" /> {t('proj.demo')}
                      </span>
                    ) : (
                      <span className="text-ink-3 tabular-nums">{p.year}</span>
                    )}
                    <span className="inline-flex items-center gap-1 text-ink-2 transition-colors group-hover:text-ink">
                      {t('proj.case')} <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}
