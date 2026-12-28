import { useEffect, useState } from 'react';
import { profile } from '../content/site';

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: profile.timezone,
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

/** Local time in Lagos, refreshed on the minute. */
export function useLagosTime(): string {
  const [time, setTime] = useState(() => fmt.format(new Date()));
  useEffect(() => {
    let timeout: number;
    const tick = () => {
      setTime(fmt.format(new Date()));
      timeout = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    timeout = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    return () => window.clearTimeout(timeout);
  }, []);
  return time;
}
