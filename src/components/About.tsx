import { about } from '../content/site';
import { Reveal } from './motion/Reveal';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page scroll-mt-16 py-28 md:py-40">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-3">
          <h2 id="about-title" className="display text-[clamp(2.75rem,6vw,6rem)] leading-[0.9]">
            {about.title}
          </h2>
        </Reveal>
        <div className="space-y-8 lg:col-span-8 lg:col-start-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} as="p" delay={i * 0.08} className="max-w-[40ch] text-[clamp(1.3rem,2.1vw,1.9rem)] leading-[1.35] text-paper/90">
              {p}
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-28 lg:grid-cols-12 lg:gap-8">
        {about.skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.06} className={`border-t border-line pt-5 lg:col-span-2 ${i === 0 ? 'lg:col-start-5' : ''}`}>
            <h3 className="font-mono text-xs uppercase tracking-wider text-mute">{s.group}</h3>
            <ul className="mt-4 space-y-1.5 text-[0.98rem] text-paper/85">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
