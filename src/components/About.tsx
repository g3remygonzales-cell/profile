import { animate, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { profile, stats } from '../data/profile';
import { Reveal, Section } from './ui';

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title={<>Front-end craft, <span className="text-gradient">end-to-end</span> delivery.</>}>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted sm:text-xl">{profile.summary}</p>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            From biotech and healthcare to real estate, hospitality and e-commerce, I've helped businesses launch and grow their presence online with
            WordPress, Webflow, React and custom builds, handling everything from UI implementation to API integrations and performance tuning.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="group h-full rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10">
                <p className="font-display text-4xl font-bold sm:text-5xl">
                  <span className="text-gradient">
                    <Counter to={s.value} suffix={s.suffix} />
                  </span>
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
