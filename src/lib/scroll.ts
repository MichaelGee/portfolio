import type Lenis from 'lenis';

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

/** Scroll to an in-page target (e.g. "#work"), then move focus there for keyboard and screen-reader users. */
export function scrollToHash(hash: string) {
  const target = hash === '#top' ? document.body : document.querySelector<HTMLElement>(hash);
  if (!target) return;
  const done = () => {
    if (target === document.body) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  if (lenis) {
    lenis.scrollTo(target === document.body ? 0 : target, { duration: 1.4, onComplete: done });
  } else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (target === document.body) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    done();
  }
  history.replaceState(null, '', hash === '#top' ? location.pathname : hash);
}

/** Jump straight to a vertical scroll offset (used to keep keyboard focus in view inside pinned sections). */
export function jumpTo(y: number) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
}
