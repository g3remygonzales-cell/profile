import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Globe } from 'lucide-react';
import { useState } from 'react';
import { projectCategories, projects, type Project } from '../data/profile';
import { Reveal, Section, asset } from './ui';

const INITIAL = 12;

function Thumb({ p }: { p: Project }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div className="bg-gradient-accent grid h-full w-full place-items-center text-white/90">
        <div className="text-center">
          <Globe className="mx-auto mb-2" size={32} />
          <p className="font-display text-lg font-semibold">{p.name}</p>
        </div>
      </div>
    );
  return (
    <img
      src={asset(`projects/${p.slug}.webp`)}
      alt={`Homepage of ${p.name}`}
      loading="lazy"
      width={800}
      height={500}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
    />
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const list = projects.filter((p) => filter === 'All' || p.category === filter);
  const visible = showAll ? list : list.slice(0, INITIAL);

  return (
    <Section id="work" eyebrow="Selected work" title={<>Sample websites I've <span className="text-gradient">helped build</span>.</>} className="bg-bg-soft">
      <Reveal>
        <div className="-mt-6 mb-10 flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${filter === c ? 'text-white' : 'border border-line bg-card text-muted hover:text-fg'}`}
            >
              {filter === c && <motion.span layoutId="filter-pill" className="bg-gradient-accent absolute inset-0 -z-0 rounded-full" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">
                {c}
                <span className="ml-1.5 opacity-60">{c === 'All' ? projects.length : projects.filter((p) => p.category === c).length}</span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.a
              layout
              key={p.slug}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-3xl border border-line bg-card shadow-sm transition-shadow hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/15"
            >
              <div className="relative">
                <div className="flex items-center gap-1.5 border-b border-line bg-bg px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 truncate text-xs text-muted">{p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  <Thumb p={p} />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0">
                  <h3 className="truncate font-display font-semibold">{p.name}</h3>
                  <p className="text-sm text-muted">{p.category}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition group-hover:rotate-45 group-hover:border-transparent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length > INITIAL && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setShowAll((s) => !s)}
            className="rounded-full border border-line bg-card px-7 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-accent"
          >
            {showAll ? 'Show less' : `Show all ${list.length} projects`}
          </button>
        </div>
      )}
    </Section>
  );
}
