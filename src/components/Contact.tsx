import { motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/profile';
import { LinkedInIcon, Reveal } from './ui';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: mailto link still works */
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]" />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">Contact</p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Let's build something <span className="text-gradient">great</span> together.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Need a new website, a redesign, or a reliable front-end developer for your team? I'd love to hear about your project.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.a
              href={`mailto:${profile.email}?subject=Project%20inquiry`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="bg-gradient-accent inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-xl shadow-accent/30"
            >
              <Mail size={18} /> Email me
            </motion.a>
            <motion.a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-8 py-4 font-semibold hover:border-accent"
            >
              <LinkedInIcon className="h-[18px] w-[18px]" /> Connect on LinkedIn
            </motion.a>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-muted sm:flex-row sm:gap-8">
            <button onClick={copy} className="inline-flex items-center gap-2 transition hover:text-fg">
              {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
              {copied ? 'Copied!' : profile.email}
            </button>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} /> {profile.location} · open to remote work
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
