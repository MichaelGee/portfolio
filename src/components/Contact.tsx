import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Copy } from '@phosphor-icons/react';
import { contact, links, profile } from '../content/site';
import { useFinePointer } from '../hooks/useMediaQuery';
import { Magnetic } from './motion/Magnetic';
import { Reveal } from './motion/Reveal';

const REST = "'wdth' 75, 'wght' 620";
const RADIUS = 300;

/** Letters of the closing line swell toward the pointer, using the display face's width and weight axes. */
function ProximityTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const frame = useRef(0);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const live = fine && !reduce;

  useEffect(() => {
    if (!live) return;
    const el = ref.current?.closest('section');
    const letters = () => Array.from(ref.current?.querySelectorAll<HTMLElement>('[data-l]') ?? []);
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        for (const l of letters()) {
          const r = l.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          const t = Math.max(0, 1 - d / RADIUS) ** 1.6;
          l.style.fontVariationSettings = `'wdth' ${75 + 25 * t}, 'wght' ${620 + 180 * t}`;
          l.style.color = t > 0.55 ? 'var(--color-accent-soft)' : '';
        }
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame.current);
      for (const l of letters()) {
        l.style.fontVariationSettings = REST;
        l.style.color = '';
      }
    };
    el?.addEventListener('pointermove', onMove);
    el?.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame.current);
      el?.removeEventListener('pointermove', onMove);
      el?.removeEventListener('pointerleave', onLeave);
    };
  }, [live]);

  return (
    <h2
      ref={ref}
      id="contact-title"
      aria-label={text}
      className="display text-[clamp(3.5rem,12.5vw,13rem)] leading-[0.86]"
    >
      {text.split(' ').map((word, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {[...word].map((ch, i) => (
            <span
              key={i}
              data-l
              className="inline-block transition-[font-variation-settings,color] duration-200 ease-out"
              style={{ fontVariationSettings: REST }}
            >
              {ch}
            </span>
          ))}
          {wi < text.split(' ').length - 1 && <span className="inline-block w-[0.14em]" />}
        </span>
      ))}
    </h2>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
    <button type="button" onClick={copy} className="pill pill-ghost min-w-[11.5rem] justify-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? 'done' : 'idle'}
          className="inline-flex items-center gap-2"
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {copied ? <Check size={18} weight="bold" aria-hidden /> : <Copy size={18} aria-hidden />}
          {copied ? 'Copied' : 'Copy address'}
        </motion.span>
      </AnimatePresence>
    </button>
    <span role="status" className="sr-only">
      {copied ? 'Email address copied to clipboard' : ''}
    </span>
    </>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page scroll-mt-16 pt-32 pb-20 md:pt-48 md:pb-28">
      <ProximityTitle text={contact.title} />

      <div className="mt-14 grid grid-cols-1 gap-12 md:mt-20 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6">
          <p className="max-w-[40ch] text-lg leading-relaxed text-paper/80">{contact.line}</p>
          <p className="mt-4 font-mono text-sm text-paper">{profile.email}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="pill pill-primary !h-14 !px-7 text-base">
                Email me
                <ArrowUpRight size={18} weight="bold" aria-hidden />
              </a>
            </Magnetic>
            <CopyEmail />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
          <ul className="divide-y divide-line border-y border-line">
            {Object.values(links).map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-lg transition-colors duration-200 hover:text-accent-soft"
                >
                  {l.label}
                  <ArrowUpRight size={20} aria-hidden className="text-mute transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
