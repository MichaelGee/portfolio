import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { experience } from '../content/site';
import { Reveal } from './motion/Reveal';

/** A timeline whose accent rule draws down as you read it. */
export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] });

  return (
    <section id="experience" aria-labelledby="experience-title" className="container-page scroll-mt-16 py-28 md:py-40">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <h2 id="experience-title" className="display text-[clamp(2.75rem,6vw,6rem)] leading-[0.9]">
              {experience.title}
            </h2>
            <p className="mt-6 max-w-[28ch] text-paper/75">
              {experience.education.degree}, {experience.education.school}
              <span className="block font-mono text-xs uppercase tracking-wider text-mute tabular">{experience.education.period}</span>
            </p>
          </Reveal>
        </div>

        <ol ref={list} className="relative lg:col-span-8">
          <span aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-line" />
          <motion.span
            aria-hidden
            className="absolute top-0 bottom-0 left-0 w-px origin-top bg-accent"
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
          />
          {experience.roles.map((r, i) => (
            <Reveal as="li" key={r.company} delay={Math.min(i, 3) * 0.04} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
              <span aria-hidden className="absolute top-2 -left-[3.5px] size-2 bg-ink ring-1 ring-paper/40" />
              <div className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-[11rem_1fr]">
                <p className="pt-1 font-mono text-xs uppercase tracking-wider text-mute tabular">{r.period}</p>
                <div>
                  <h3 className="display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none [font-variation-settings:'wdth'_85,'wght'_600]">
                    {r.company}
                    {r.contract && (
                      <span className="ml-3 inline-block translate-y-[-0.35em] rounded-full border border-line px-2 py-0.5 align-middle font-sans text-xs font-medium tracking-normal text-mute">
                        Contract
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 text-[0.95rem] text-paper">{r.role}</p>
                  <p className="mt-1 max-w-[52ch] text-[0.95rem] leading-relaxed text-paper/70">{r.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
