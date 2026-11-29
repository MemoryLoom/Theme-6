import { memo, useEffect, useState } from 'react';

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return {
    done: ms === 0,
    units: [
      { label: 'Days', value: Math.floor(ms / 86_400_000) },
      { label: 'Hours', value: Math.floor((ms / 3_600_000) % 24) },
      { label: 'Minutes', value: Math.floor((ms / 60_000) % 60) },
      { label: 'Seconds', value: Math.floor((ms / 1000) % 60) },
    ],
  };
}

/** Live countdown to the muhurtham. Isolated so its per-second updates never re-render the page. */
export const Countdown = memo(function Countdown({ dateISO }: { dateISO: string }) {
  const target = new Date(dateISO).getTime();
  const [state, setState] = useState(() => diff(target));

  useEffect(() => {
    const id = window.setInterval(() => setState(diff(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (state.done) {
    return <p className="display text-4xl italic text-brass-soft">Today, we begin.</p>;
  }

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-8" role="timer" aria-live="off">
      {state.units.map((u, i) => (
        <div
          key={u.label}
          className={`rounded-xl border border-brass/25 bg-teak-2/70 px-1.5 py-3.5 text-center shadow-[0_12px_28px_-16px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:rounded-none sm:border-0 sm:bg-transparent sm:px-1 sm:py-0 sm:shadow-none ${i > 0 ? 'sm:border-l sm:border-kasavu/15' : ''}`}
        >
          <span className="display block text-[clamp(2rem,8.5vw,5.8rem)] tabular-nums text-ivory">
            {String(u.value).padStart(2, '0')}
          </span>
          <span className="eyebrow mt-1.5 block text-[0.52rem] tracking-[0.16em] text-brass-soft/85 sm:mt-2 sm:text-[0.65rem] sm:tracking-[0.38em]">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
});
