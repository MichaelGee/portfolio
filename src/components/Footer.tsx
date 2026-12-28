import { ArrowUp } from '@phosphor-icons/react';
import { profile } from '../content/site';
import { useLagosTime } from '../hooks/useLagosTime';
import { scrollToHash } from '../lib/scroll';

export function Footer() {
  const time = useLagosTime();
  return (
    <footer className="container-page border-t border-line">
      <div className="flex flex-col gap-4 py-8 font-mono text-xs uppercase tracking-wider text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="tabular">
          Lagos <time className="text-paper">{time}</time> · UTC+1
        </p>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToHash('#top');
          }}
          className="group relative before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] inline-flex items-center gap-2 hover:text-paper"
        >
          Back to top
          <ArrowUp size={14} weight="bold" aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
