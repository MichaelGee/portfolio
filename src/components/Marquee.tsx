import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { teams } from '../content/site';

/** One marquee on the page: the teams I've built for. It leans with scroll speed, and pauses on hover. */
export function Marquee() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 });
  const skewX = useTransform(velocity, [-2500, 0, 2500], reduce ? [0, 0, 0] : [4, 0, -4], { clamp: true });

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {teams.map((t) => (
        <li key={t} className="flex items-center">
          <span className="display px-8 text-[clamp(3rem,9vw,8.5rem)] leading-none text-paper/90 md:px-12">{t}</span>
          <span aria-hidden className="size-3 shrink-0 bg-accent md:size-4" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="teams-title" className="marquee overflow-hidden border-y border-line py-10 md:py-14">
      <h2 id="teams-title" className="sr-only">
        Teams I’ve built for
      </h2>
      {/* Skew and the CSS loop live on separate elements so the two transforms never fight. */}
      <motion.div style={{ skewX }}>
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </motion.div>
    </section>
  );
}
