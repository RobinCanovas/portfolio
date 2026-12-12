import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { useContent, useLang } from '../i18n';
import { href } from '../router';
import type { Domain } from '../types';
import { DomainIcon } from './DomainIcon';
import { ProjectVisual } from './ProjectVisual';
import { CompanyLogo, Section } from './ui';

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
  // "All" shows the featured projects as cards and the rest as an index; a chosen field shows all its projects as cards.
  const cards = filter === 'All' ? visible.filter((p) => p.featured) : visible;
  const rest = filter === 'All' ? visible.filter((p) => !p.featured) : [];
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

      {/* The projects that matter most get a full card; the others read as a ruled index, like the back of a report. */}
      <ul className={`grid gap-6 md:grid-cols-2 ${filter === 'All' ? '' : 'lg:grid-cols-3'}`}>
        {cards.map((p, i) => {
          const exp = p.experienceId ? c.findExperience(p.experienceId) : undefined;
          return (
            <motion.li
              key={p.id}
              id={`project-${p.id}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: (i % 2) * 0.06, ease: [0.16, 1, 0.3, 1] } }}
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
              className="flex min-w-0"
            >
              <a
                href={href.project(p.id)}
                onPointerEnter={() => replay(p.id)}
                onFocus={() => replay(p.id)}
                className="panel group relative flex w-full flex-col overflow-hidden rounded-md p-6 transition-colors duration-300 hover:border-ink/30"
              >
                <div className="-mx-6 -mt-6 mb-5 aspect-[2.3/1] overflow-hidden border-b border-ink/10">
                  <ProjectVisual id={p.id} replay={replays[p.id]} className="size-full" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-2">
                    {exp && <CompanyLogo company={exp.company} size={24} />}
                    <span className="label truncate text-ink-3">{p.context}</span>
                  </span>
                  {p.confidential && <Lock className="size-4 shrink-0 text-ochre" aria-label={t('exp.confidential')} />}
                </div>
                <h3 className="mt-3 font-serif text-[1.7rem] leading-[1.15] text-ink transition-colors duration-200 group-hover:text-accent">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.description}</p>

                {p.outcome[0] && (
                  <p className="mt-4 border-l-2 border-accent/70 pl-3 text-sm leading-snug text-ink">
                    <span className="mb-0.5 block label text-accent">{t('page.result')}</span>
                    {p.outcome[0]}
                  </p>
                )}

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-ink/10 pt-4 text-xs">
                  <span className="truncate font-mono text-ink-3">{p.stack.map((tech) => c.tech(tech)).join(' · ')}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-ink-2 transition-colors group-hover:text-ink">
                    {p.demo ? t('proj.demo') : t('proj.case')}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </motion.li>
          );
        })}
      </ul>

      {rest.length > 0 && (
        <div className="mt-16">
          <h3 className="label text-ink-3">
            {t('proj.others')} <span className="text-ink-4 tabular-nums">{rest.length}</span>
          </h3>
          <ul className="mt-4 border-b border-ink/10">
            {rest.map((p) => (
              <li key={p.id} id={`project-${p.id}`}>
                <a
                  href={href.project(p.id)}
                  className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-5 border-t border-ink/10 py-4 transition-colors duration-200 hover:bg-ink/[0.025] sm:grid-cols-[3.5rem_1fr_15rem_auto] sm:gap-x-8"
                >
                  <span className="font-mono text-xs text-ink-3 tabular-nums">{p.year}</span>
                  <span className="min-w-0">
                    <span className="block font-serif text-xl leading-snug text-ink transition-colors duration-200 group-hover:text-accent">{p.title}</span>
                    <span className="mt-1 block truncate text-sm text-ink-3">
                      {p.context}
                      {p.demo && <span className="text-good"> · {t('proj.demo')}</span>}
                    </span>
                  </span>
                  <span className="hidden truncate font-mono text-xs text-ink-3 sm:block">{p.stack.map((tech) => c.tech(tech)).join(' · ')}</span>
                  <ArrowUpRight className="size-4 self-center text-ink-3 transition-colors group-hover:text-ink" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
