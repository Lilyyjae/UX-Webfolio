import { useEffect, useMemo, useState } from 'react';

const ZONES = [
  { city: 'Seoul', timeZone: 'Asia/Seoul' },
  { city: 'London', timeZone: 'Europe/London' },
] as const;

/** Re-renders at the start of every minute (not on a drifting interval). */
function useMinute() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let id = 0;
    const schedule = () => {
      const ms = 60_000 - (Date.now() % 60_000) + 50;
      id = window.setTimeout(() => {
        setNow(new Date());
        schedule();
      }, ms);
    };
    schedule();
    // Catch up straight away if the tab was asleep.
    const onVisible = () => !document.hidden && setNow(new Date());
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);
  return now;
}

/** Live 24-hour local times; DST is handled by the IANA zones. */
export function LocalTimes() {
  const now = useMinute();
  const formatters = useMemo(
    () =>
      ZONES.map((z) => ({
        ...z,
        fmt: new Intl.DateTimeFormat('en-GB', {
          timeZone: z.timeZone,
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        }),
      })),
    [],
  );

  return (
    <dl className="local-times" aria-label="Local times">
      {formatters.map(({ city, timeZone, fmt }) => (
        <div key={timeZone} className="local-times__row">
          <dt>{city}</dt>
          <dd>{fmt.format(now)}</dd>
        </div>
      ))}
    </dl>
  );
}
