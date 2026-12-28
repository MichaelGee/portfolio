import { useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { moreWork, type IndexItem } from '../content/site';
import { useFinePointer } from '../hooks/useMediaQuery';
import { easeOut } from '../lib/motion';
import { Picture } from './Picture';
import { Reveal } from './motion/Reveal';

// Preview size in rem, so it scales with the root font size on large displays.
const PREVIEW_REM = 24;

function Row({ item, onEnter, fine }: { item: IndexItem; onEnter: () => void; fine: boolean }) {
  const content = (
    <>
      {!fine && item.image && (
        <span className="col-span-12 mb-1 block aspect-[16/10] w-full overflow-hidden border border-line sm:col-span-3 sm:mb-0">
          <Picture img={item.image} sizes="(min-width: 640px) 25vw, 100vw" className="size-full object-cover object-top" />
        </span>
      )}
      <span className="display col-span-12 text-[clamp(1.9rem,4.2vw,3.75rem)] leading-none transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-3 sm:col-span-9 md:col-span-5">
        {item.title}
      </span>
      <span className="col-span-12 text-[0.95rem] leading-snug text-paper/75 md:col-span-4">{item.kind}</span>
      <span className="col-span-10 font-mono text-xs text-mute md:col-span-2">{item.stack}</span>
      <span className="col-span-2 flex justify-end md:col-span-1">
        {item.href ? (
          <ArrowUpRight
            size={22}
            aria-hidden
            className="text-mute transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
          />
        ) : (
          <span className="font-mono text-xs uppercase tracking-wider text-mute">Private</span>
        )}
      </span>
    </>
  );

  const cls = 'group grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-7 md:py-9';
  return (
    <li className="border-t border-line last:border-b" onPointerEnter={onEnter}>
      {item.href ? (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls} onFocus={onEnter}>
          {content}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <div className={cls}>{content}</div>
      )}
    </li>
  );
}

/** A typographic index. On desktop a preview of each project trails the pointer. */
export function WorkIndex() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  // Warm the preview images the first time the pointer reaches the list, so the first hover doesn't flash.
  const warmed = useRef(false);
  const warm = () => {
    if (warmed.current) return;
    warmed.current = true;
    for (const item of moreWork.items) {
      if (!item.image) continue;
      const img = new Image();
      img.src = `${item.image.base}-800.avif`;
    }
  };

  const onMove = (e: PointerEvent<HTMLUListElement>) => {
    const w = PREVIEW_REM * parseFloat(getComputedStyle(document.documentElement).fontSize);
    x.set(e.clientX - w / 2);
    y.set(e.clientY - w / 1.6 - 24);
  };

  const current = active !== null ? moreWork.items[active] : null;
  const showPreview = fine && !reduce && current?.image;

  return (
    <section aria-labelledby="more-title" className="container-page py-28 md:py-40">
      <Reveal>
        <h2 id="more-title" className="display mb-12 text-[clamp(2.75rem,6vw,6rem)] leading-[0.9] md:mb-16">
          {moreWork.title}
        </h2>
      </Reveal>

      <ul onPointerMove={fine ? onMove : undefined} onPointerEnter={fine ? warm : undefined} onPointerLeave={() => setActive(null)}>
        {moreWork.items.map((item, i) => (
          <Row key={item.title} item={item} fine={fine} onEnter={() => setActive(i)} />
        ))}
      </ul>

      {fine && !reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-40"
          style={{ x: sx, y: sy, width: `${PREVIEW_REM}rem`, height: `${PREVIEW_REM / 1.6}rem` }}
        >
          <AnimatePresence>
            {showPreview && current?.image && (
              <motion.div
                key={current.title}
                className="absolute inset-0 overflow-hidden border border-line bg-ink-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]"
                initial={{ opacity: 0, scale: 0.92, clipPath: 'inset(0% 0% 100% 0%)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
                transition={{ duration: 0.45, ease: easeOut }}
              >
                <Picture img={current.image} sizes={`${PREVIEW_REM}rem`} className="size-full object-cover object-top" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
