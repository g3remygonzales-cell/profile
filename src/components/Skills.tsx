import { motion } from 'framer-motion';
import { Blocks, Code2, Database, Wrench, Workflow } from 'lucide-react';
import { skillGroups } from '../data/profile';
import { Reveal, Section } from './ui';

const icons = [Code2, Blocks, Wrench, Database, Workflow];

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title={<>The toolkit behind <span className="text-gradient">the work</span>.</>} className="bg-bg-soft">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, gi) => {
          const Icon = icons[gi % icons.length];
          return (
            <Reveal key={g.title} delay={gi * 0.08} className={gi === 2 ? 'lg:row-span-2' : ''}>
              <div className="h-full rounded-3xl border border-line bg-card p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="bg-gradient-accent grid h-10 w-10 place-items-center rounded-xl text-white">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{g.title}</h3>
                </div>
                <motion.ul
                  className="flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-60px' }}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
                >
                  {g.items.map((s) => (
                    <motion.li
                      key={s}
                      variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
                      whileHover={{ y: -3 }}
                      className="cursor-default rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                    >
                      {s}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
