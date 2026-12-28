import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, LockSimple } from '@phosphor-icons/react';
import { work, type CaseStudy, type Img } from '../content/site';
import { Picture } from './Picture';
import { Reveal } from './motion/Reveal';
import { jumpTo } from '../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

const PAN = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

function Frame({ img, sizes, className = '' }: { img: Img; sizes: string; className?: string }) {
  return (
    <div className={`border border-line bg-ink-2 ${className}`}>
      <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-line px-3">
        <span className="size-2 rounded-full bg-paper/15" />
        <span className="size-2 rounded-full bg-paper/15" />
        <span className="size-2 rounded-full bg-paper/15" />
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <Picture img={img} sizes={sizes} className="size-full object-cover object-left-top" />
      </div>
    </div>
  );
}

function Panel({ item }: { item: CaseStudy }) {
  const [main, second] = item.images;
  return (
    <article
      data-panel
      aria-labelledby={`${item.slug}-title`}
      className="mx-auto grid w-full max-w-[90rem] shrink-0 grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 motion-safe:lg:mx-0 motion-safe:lg:w-[90vw] motion-safe:lg:max-w-none motion-safe:lg:px-[3vw]"
    >
      <div className={`relative lg:col-span-8 ${second ? 'pb-[16%]' : ''}`}>
        <Frame img={main} sizes="(min-width: 1024px) 60vw, 100vw" />
        {second && (
          <div data-float className="absolute right-[-3%] bottom-0 w-[46%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
            <Frame img={second} sizes="(min-width: 1024px) 28vw, 50vw" />
          </div>
        )}
      </div>

      <div className="lg:col-span-4">
        <h3 id={`${item.slug}-title`} className="display text-[clamp(2.1rem,3.4vw,3.6rem)] leading-[0.95]">
          {item.title}
        </h3>
        <p className="mt-5 font-mono text-xs uppercase leading-relaxed tracking-wider text-mute">
          <span className="text-paper">{item.company}</span> · {item.period}
          <br />
          {item.role}
        </p>
        <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-paper/80">
          {item.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-mute">
          {item.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="mt-8">
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw inline-flex items-center gap-1.5 text-[0.98rem] font-medium"
            >
              Visit {item.linkLabel}
              <ArrowUpRight size={16} weight="bold" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <p className="inline-flex items-center gap-2 text-sm text-mute">
              <LockSimple size={16} aria-hidden />
              {item.note}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * Desktop: the section pins and the projects pan sideways as you scroll, second screenshots floating over the first.
 * Phones, tablets and reduced motion: a plain vertical list.
 */
export function SelectedWork() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(PAN, () => {
      const t = track.current!;
      const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
      const pan = gsap.to(t, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      // Keyboard users: focusing a link in an off-screen panel would scroll the clipped wrapper sideways
      // and break the pan. Undo that, and scroll the page to where the pan shows the focused panel.
      const w = wrap.current!;
      const onFocus = (e: FocusEvent) => {
        w.scrollLeft = 0;
        const panel = (e.target as HTMLElement).closest<HTMLElement>('[data-panel]');
        const st = pan.scrollTrigger;
        if (!panel || !st) return;
        const x = panel.offsetLeft - (window.innerWidth - panel.offsetWidth) / 2;
        const progress = gsap.utils.clamp(0, 1, x / Math.max(1, distance()));
        jumpTo(st.start + progress * (st.end - st.start));
      };
      w.addEventListener('focusin', onFocus);

      gsap.utils.toArray<HTMLElement>('[data-float]', t).forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 18 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: { trigger: el.closest('[data-panel]'), containerAnimation: pan, start: 'left right', end: 'right left', scrub: true },
          },
        );
      });

      return () => w.removeEventListener('focusin', onFocus);
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
    };
  }, []);

  return (
    <section id="work" aria-labelledby="work-title" className="relative">
      <div ref={wrap} className="relative motion-safe:lg:h-[100dvh] motion-safe:lg:overflow-hidden">
        <div
          ref={track}
          className="flex flex-col gap-28 py-24 md:gap-36 md:py-32 motion-safe:lg:h-full motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:items-center motion-safe:lg:gap-0 motion-safe:lg:py-0"
        >
          <header className="mx-auto w-full max-w-[90rem] shrink-0 px-4 md:px-8 lg:px-12 motion-safe:lg:mx-0 motion-safe:lg:w-[44vw] motion-safe:lg:max-w-none motion-safe:lg:pr-[4vw] motion-safe:lg:pl-[3vw]">
            <Reveal>
              <h2 id="work-title" className="display text-[clamp(3.75rem,9.5vw,10rem)] leading-[0.86]">
                {work.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[30ch] text-lg leading-relaxed text-paper/80">{work.lede}</p>
              <p aria-hidden className="mt-10 hidden items-center gap-3 font-mono text-xs uppercase tracking-wider text-mute motion-safe:lg:flex">
                Keep scrolling
                <ArrowRight size={14} weight="bold" />
              </p>
            </Reveal>
          </header>
          {work.items.map((item) => (
            <Panel key={item.slug} item={item} />
          ))}
          <div aria-hidden className="hidden shrink-0 motion-safe:lg:block motion-safe:lg:w-[6vw]" />
        </div>

        <div aria-hidden className="absolute inset-x-12 bottom-8 hidden h-px bg-line motion-safe:lg:block">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </section>
  );
}
