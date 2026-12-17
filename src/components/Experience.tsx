import { motion, useScroll } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { useRef } from 'react';
import { education, experience } from '../data/profile';
import { Reveal, Section } from './ui';

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });

  return (
    <Section id="experience" eyebrow="Experience" title={<>A decade-plus of <span className="text-gradient">shipping</span>.</>}>
      <div ref={ref} className="relative">
        {/* timeline track + animated fill */}
        <div className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2" />
        <motion.div style={{ scaleY: scrollYProgress }} className="bg-gradient-accent absolute bottom-0 left-4 top-0 w-px origin-top md:left-1/2" />

        <div className="space-y-12">
          {experience.map((job, i) => {
            const right = i % 2 === 1;
            return (
              <div key={job.period} className="relative md:grid md:grid-cols-2 md:gap-16">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="bg-gradient-accent absolute left-4 top-7 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full text-white ring-8 ring-bg md:left-1/2"
                >
                  <Briefcase size={16} />
                </motion.span>
                <Reveal y={0} initial={{ opacity: 0, x: right ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} className={`pl-14 md:pl-0 ${right ? 'md:col-start-2' : 'md:text-right'}`}>
                  <article className="group rounded-3xl border border-line bg-card p-7 transition hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10">
                    <p className="text-sm font-semibold text-accent">{job.period}</p>
                    <h3 className="mt-2 font-display text-xl font-bold">{job.role}</h3>
                    <p className="mt-1 font-medium">{job.company}</p>
                    <p className="mt-1 text-sm text-muted">
                      {job.place} · {job.type}
                    </p>
                    <ul className={`mt-4 space-y-2 text-muted ${right ? '' : 'md:ml-auto'}`}>
                      {job.points.map((p) => (
                        <li key={p} className={`flex gap-2 ${right ? '' : 'md:flex-row-reverse'}`}>
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>

      <Reveal className="mt-20">
        <div className="flex flex-col items-start gap-5 rounded-3xl border border-line bg-gradient-to-br from-accent/10 to-accent-2/10 p-8 sm:flex-row sm:items-center">
          <span className="bg-gradient-accent grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white">
            <GraduationCap size={26} />
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Education</p>
            <h3 className="mt-1 font-display text-xl font-bold">{education.degree}</h3>
            <p className="text-muted">
              {education.school} · {education.period}
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
