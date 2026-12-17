import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Mail, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import portrait from '../assets/profile.webp';
import { LinkedInIcon } from './ui';

function useTypewriter(words: string[], speed = 70, pause = 1800) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return;
    }
    const word = words[i % words.length];
    const done = !deleting && text === word;
    const cleared = deleting && text === '';
    const t = setTimeout(
      () => {
        if (done) setDeleting(true);
        else if (cleared) {
          setDeleting(false);
          setI((n) => n + 1);
        } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      },
      done ? pause : deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } } };

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  // gentle parallax on the background glows following the pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const x1 = useTransform(sx, (v) => v * 40);
  const y1 = useTransform(sy, (v) => v * 40);
  const x2 = useTransform(sx, (v) => v * -30);
  const y2 = useTransform(sy, (v) => v * -30);

  return (
    <section
      id="top"
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
      className="relative flex min-h-svh items-center overflow-hidden px-5 pb-20 pt-28"
    >
      {/* background */}
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <motion.div style={{ x: x1, y: y1 }} className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-accent/25 blur-[110px]" />
      <motion.div style={{ x: x2, y: y2 }} className="pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-accent-2/20 blur-[110px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 text-center lg:order-1 lg:text-left">
          <motion.div variants={item} className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-4 py-1.5 text-sm text-muted backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Available for freelance projects
          </motion.div>

          <motion.h1 variants={item} className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-gradient">Geremy</span>
            <br />
            Gonzales.
          </motion.h1>

          <motion.p variants={item} className="mt-6 min-h-8 font-display text-lg font-medium text-muted sm:text-2xl" aria-label={profile.title}>
            {typed}
            <span className="caret ml-0.5 inline-block w-[2px] bg-accent align-middle" style={{ height: '1.1em' }} />
          </motion.p>

          <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted lg:mx-0">
            I build fast, polished and maintainable websites. 13+ years turning designs into pixel-perfect, user-focused experiences for clients around the world.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a href="#work" className="bg-gradient-accent group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-xl shadow-accent/30 transition hover:-translate-y-0.5 hover:brightness-110">
              View my work
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-accent">
              <Mail size={18} /> Get in touch
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center justify-center gap-6 text-sm text-muted lg:justify-start">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} /> {profile.location}
            </span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-accent">
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
          </motion.div>
        </motion.div>

        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 mx-auto lg:order-2"
        >
          <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="relative h-72 w-72 sm:h-96 sm:w-96">
            <div className="ring-spin absolute -inset-1.5 rounded-full opacity-90 blur-[2px]" />
            <div className="absolute -inset-10 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-bg bg-gradient-to-br from-[#2a2f5a] via-[#1b2244] to-[#0f3a4a]">
              <img src={portrait} alt="Portrait of Geremy Gonzales" width={768} height={768} className="h-full w-full object-cover" fetchPriority="high" />
            </div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
              className="absolute -left-4 bottom-10 hidden rounded-2xl sm:block border border-line bg-card/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-10"
            >
              <p className="font-display text-2xl font-bold text-gradient">13+</p>
              <p className="text-xs text-muted">Years experience</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 }}
              className="absolute -right-2 top-10 hidden rounded-2xl sm:block border border-line bg-card/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-8"
            >
              <p className="font-display text-2xl font-bold text-gradient">80+</p>
              <p className="text-xs text-muted">Sites shipped</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted sm:block"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
