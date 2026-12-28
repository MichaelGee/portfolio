import { useRef, type MouseEvent } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from '@phosphor-icons/react';
import { profile } from '../content/site';
import { easeInOut, easeOut } from '../lib/motion';
import { scrollToHash } from '../lib/scroll';
import { Picture } from './Picture';

function Letters({ word, delay }: { word: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <>
      {[...word].map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="kinetic-letter will-change-transform"
          initial={reduce ? { opacity: 0 } : { y: '108%' }}
          animate={reduce ? { opacity: 1 } : { y: '0%' }}
          transition={{ delay: reduce ? 0 : delay + i * 0.045, duration: reduce ? 0.4 : 1.1, ease: easeOut }}
        >
          {ch}
        </motion.span>
      ))}
    </>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], ['0vw', reduce ? '0vw' : '-9vw']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['0vw', reduce ? '0vw' : '7vw']);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%']);

  const goWork = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToHash('#work');
  };

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-24 pb-12 lg:pb-10">
      <div className="container-page grid min-h-[calc(100dvh-8.5rem)] grid-cols-1 content-end gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <h1
          aria-label={profile.name}
          className="display relative z-10 text-[clamp(4.25rem,19vw,8rem)] leading-[0.84] mix-blend-difference sm:text-[clamp(5rem,16vw,15rem)] lg:text-[clamp(6rem,17.5vw,17rem)] lg:col-start-1 lg:col-end-11 lg:row-start-1 lg:self-end"
        >
          <motion.span style={{ x: x1 }} className="block overflow-hidden pt-[0.04em] pb-[0.06em]">
            <Letters word={profile.first} delay={0.15} />
          </motion.span>
          <motion.span style={{ x: x2 }} className="block overflow-hidden pt-[0.04em] pb-[0.06em] pl-[9vw] lg:pl-[7vw]">
            <Letters word={profile.last} delay={0.4} />
          </motion.span>
        </h1>

        <motion.div
          className="lg:col-start-1 lg:col-end-6 lg:row-start-2"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0.1 : 1.05, duration: 0.9, ease: easeOut }}
        >
          <p className="max-w-[34ch] text-lg leading-relaxed text-paper/85 md:text-xl">{profile.heroLine}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" onClick={goWork} className="pill pill-primary">
              See work
              <ArrowDownRight size={18} weight="bold" aria-hidden />
            </a>
            <a href={`mailto:${profile.email}`} className="pill pill-ghost">
              Email me
            </a>
          </div>
        </motion.div>

        <figure className="relative lg:col-start-9 lg:col-end-13 lg:row-start-1 lg:row-end-3 lg:self-end">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden bg-ink [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
            initial={reduce ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ delay: reduce ? 0 : 0.3, duration: reduce ? 0.4 : 1.4, ease: easeInOut }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ y: imgY }}
              initial={reduce ? false : { scale: 1.22 }}
              animate={{ scale: 1.06 }}
              transition={{ delay: 0.3, duration: 2, ease: easeOut }}
            >
              <Picture
                img={profile.portrait}
                widths={[720, 1200]}
                width={1200}
                height={1500}
                sizes="(min-width: 1024px) 30vw, 100vw"
                priority
                className="size-full object-cover object-top"
              />
            </motion.div>
          </motion.div>
          <motion.figcaption
            className="mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-mute"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0.2 : 1.5, duration: 0.6 }}
          >
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.now}
          </motion.figcaption>
        </figure>
      </div>
    </section>
  );
}
