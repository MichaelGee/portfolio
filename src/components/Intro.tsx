import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { intro } from '../content/site';

type Word = { text: string; highlight: boolean };

const words: Word[] = intro.flatMap((seg) =>
  seg.text.split(' ').map((text) => ({ text, highlight: !!seg.highlight })),
);

function ScrubWord({ word, progress, range }: { word: Word; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className={word.highlight ? 'text-accent-soft' : undefined}>
      {word.text}{' '}
    </motion.span>
  );
}

/** The intro reads in as you scroll: each word brightens in order, so the sentence is paced by the reader. */
export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });

  return (
    <section aria-labelledby="intro-title" className="container-page py-32 md:py-48">
      <h2 id="intro-title" className="sr-only">
        Introduction
      </h2>
      <p
        ref={ref}
        className="display max-w-[22ch] text-[clamp(2rem,5.4vw,5.25rem)] leading-[1.02] [font-variation-settings:'wdth'_85,'wght'_560] md:ml-[8.33%]"
      >
        {reduce
          ? words.map((w, i) => (
              <span key={i} className={w.highlight ? 'text-accent-soft' : undefined}>
                {w.text}{' '}
              </span>
            ))
          : words.map((w, i) => (
              <ScrubWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
      </p>
    </section>
  );
}
