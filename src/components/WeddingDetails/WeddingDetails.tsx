import { CalendarPlus, MapPin, Navigation } from 'lucide-react';
import { useRef } from 'react';
import { gsap, parallax, revealOnScroll } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { Countdown } from '../Countdown/Countdown';
import { Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

function calendarUrl() {
  const start = new Date(wedding.dateISO);
  const end = new Date(start.getTime() + 2 * 3_600_000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Wedding of ${wedding.bride.name} & ${wedding.groom.name}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: `${wedding.venue.name}, ${wedding.venue.address}`,
    details: wedding.invitationText,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

/** Venue, countdown and the day's schedule as a timeline that draws itself on scroll. */
export function WeddingDetails() {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (mm, el) => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      parallax(el.querySelector('[data-bg]')!, el, 18);
      gsap.fromTo('[data-line]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline]', start: 'top 70%', end: 'bottom 60%', scrub: true } });
    });
    revealOnScroll(el, el.querySelectorAll('[data-head] .split-word'), 'words', 'top 70%');
    revealOnScroll(el.querySelector('[data-count]')!, '[data-count] > *', 'fade', 'top 80%');
    revealOnScroll(el.querySelector('[data-venue]')!, '[data-venue] > *', 'fade', 'top 80%');
    gsap.utils.toArray<HTMLElement>('[data-event]', el).forEach((ev) => revealOnScroll(ev, ev.children, 'fade', 'top 82%'));
  });

  return (
    <section ref={root} id="details" className="relative overflow-hidden bg-teak text-kasavu" aria-label="Wedding venue and details">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div data-bg className="absolute inset-[-10%_0]">
          <Picture photo={wedding.photos.details} alt="" sizes="100vw" className="photo-cover opacity-30" style={{ filter: 'grayscale(.3) sepia(.25)' }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-teak via-teak/70 to-teak" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 dk:py-40">
        <header className="text-center">
          <p className="eyebrow text-brass">Chapter IV · The Day</p>
          <SplitText as="h2" data-head text="Counting the moments" className="display mt-5 text-[clamp(2.4rem,6vw,5.4rem)] text-ivory dk:mt-6" />
        </header>

        <div data-count className="mx-auto mt-12 max-w-3xl dk:mt-16">
          <Countdown dateISO={wedding.dateISO} />
          <p className="mt-6 text-center text-[0.9rem] font-light text-kasavu/65 sm:text-[0.95rem] dk:mt-8">
            until the muhurtham · {wedding.dateDisplay}, {wedding.muhurtham}
          </p>
        </div>

        <div className="mt-16 grid gap-16 dk:mt-28 dk:grid-cols-2 dk:gap-24">
          <div data-venue>
            <p className="eyebrow text-brass">Venue</p>
            <h3 className="display mt-5 text-[clamp(2.2rem,4vw,3.6rem)] text-ivory">{wedding.venue.name}</h3>
            <p className="mt-2 font-display text-xl italic text-brass-soft">{wedding.venue.detail}</p>
            <p className="mt-6 flex items-start gap-3 text-[0.98rem] font-light leading-relaxed text-kasavu/75">
              <MapPin size={18} strokeWidth={1.25} className="mt-1 shrink-0 text-brass" />
              {wedding.venue.address}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <a className="btn-ghost w-full sm:w-auto" href={wedding.venue.mapsUrl} target="_blank" rel="noreferrer">
                <Navigation size={14} strokeWidth={1.25} /> Directions
              </a>
              <a className="btn-ghost w-full sm:w-auto" href={calendarUrl()} target="_blank" rel="noreferrer">
                <CalendarPlus size={14} strokeWidth={1.25} /> Save the date
              </a>
            </div>

            <div className="mt-14 border-t border-kasavu/15 pt-8">
              <p className="eyebrow text-brass">{wedding.venue.reception.name}</p>
              <p className="mt-3 text-[0.95rem] font-light text-kasavu/75">{wedding.venue.reception.address}</p>
              <p className="mt-1 font-display text-lg italic text-brass-soft">{wedding.venue.reception.time}</p>
              <a className="mt-4 inline-flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.25em] text-kasavu/80 underline-offset-8 hover:underline" href={wedding.venue.reception.mapsUrl} target="_blank" rel="noreferrer">
                <MapPin size={13} strokeWidth={1.25} /> Map
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-brass">Order of the day</p>
            <ol data-timeline className="relative mt-10 pl-10">
              <span className="absolute left-[5px] top-2 bottom-2 w-px bg-kasavu/15" aria-hidden="true" />
              <span data-line className="absolute left-[5px] top-2 bottom-2 w-px origin-top bg-brass" aria-hidden="true" />
              {wedding.schedule.map((s) => (
                <li key={s.title} data-event className="relative pb-12 last:pb-0">
                  <span className="absolute -left-10 top-2 h-[11px] w-[11px] rotate-45 border border-brass bg-teak" aria-hidden="true" />
                  <p className="eyebrow text-[0.65rem] text-brass-soft">{s.time}</p>
                  <h4 className="display mt-2 text-3xl text-ivory">{s.title}</h4>
                  <p className="mt-2 max-w-sm text-[0.95rem] font-light leading-relaxed text-kasavu/65">{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
