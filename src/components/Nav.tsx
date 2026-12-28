import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, AnimatePresence, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { List, X } from '@phosphor-icons/react';
import { nav, profile } from '../content/site';
import { useLagosTime } from '../hooks/useLagosTime';
import { scrollToHash } from '../lib/scroll';
import { easeOut } from '../lib/motion';

function onAnchor(e: MouseEvent<HTMLAnchorElement>, after?: () => void) {
  const href = e.currentTarget.getAttribute('href');
  if (!href?.startsWith('#')) return;
  e.preventDefault();
  after?.();
  scrollToHash(href);
}

export function Nav() {
  const time = useLagosTime();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160);
    setSolid(y > 24);
  });

  // Highlight the section in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: reduce ? 0 : 0.35, ease: easeOut }}
      >
        <div
          className={`transition-[background-color,border-color] duration-300 border-b ${
            solid ? 'bg-ink/95 border-line' : 'bg-transparent border-transparent'
          }`}
        >
          <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-6">
            <a href="#top" onClick={(e) => onAnchor(e)} className="group relative before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] flex items-center gap-2.5 text-[0.95rem] font-medium">
              <span aria-hidden className="size-2.5 bg-accent transition-transform duration-300 group-hover:rotate-45" />
              {profile.name}
            </a>

            <ul className="hidden items-center gap-8 text-[0.95rem] md:flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => onAnchor(e)}
                    aria-current={active === item.href.slice(1) ? 'true' : undefined}
                    className="link-draw relative before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] text-mute transition-colors duration-200 hover:text-paper aria-[current=true]:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-6 md:flex">
              <p className="font-mono text-xs uppercase tracking-wider text-mute tabular">
                Lagos <time className="text-paper">{time}</time>
              </p>
              <a href={`mailto:${profile.email}`} className="pill pill-primary !h-10 !px-4 text-sm">
                Email me
              </a>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm md:hidden"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <List size={18} weight="regular" aria-hidden />
              Menu
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu: native dialog for focus trapping and Escape handling. */}
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-ink p-0 text-paper backdrop:bg-ink"
      >
        <AnimatePresence>
          {open && (
            <motion.div
              className="container-page flex h-full flex-col pb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex h-16 items-center justify-between">
                <span className="flex items-center gap-2.5 font-medium">
                  <span aria-hidden className="size-2.5 bg-accent" />
                  {profile.name}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm"
                >
                  <X size={18} aria-hidden />
                  Close
                </button>
              </div>
              <ul className="mt-12 flex flex-col gap-2">
                {[...nav, { label: 'Contact', href: '#contact' }].map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.a
                      href={item.href}
                      onClick={(e) => onAnchor(e, () => setOpen(false))}
                      className="display block py-1 text-[16vw] leading-[0.95]"
                      initial={reduce ? { opacity: 0 } : { y: '100%' }}
                      animate={reduce ? { opacity: 1 } : { y: '0%' }}
                      transition={{ delay: 0.05 + i * 0.06, duration: 0.7, ease: easeOut }}
                    >
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-end justify-between gap-4">
                <a href={`mailto:${profile.email}`} className="pill pill-primary">
                  Email me
                </a>
                <p className="font-mono text-xs uppercase tracking-wider text-mute tabular">
                  Lagos <time className="text-paper">{time}</time>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
