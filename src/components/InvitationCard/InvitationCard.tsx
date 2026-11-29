import { useRef } from 'react';
import { gsap, parallax } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { LampMark } from '../ui/Ornament';
import { Picture } from '../ui/Picture';

/** Traditional Kerala invitation — kasavu-bordered card that unfolds over a subtle temple facade backdrop. */
export function InvitationCard() {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (mm, el) => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      parallax(el.querySelector('[data-bg]')!, el, 14);
    });
    const card = el.querySelector('[data-card]')!;
    gsap
      .timeline({ scrollTrigger: { trigger: card, start: 'top 86%', once: true } })
      .fromTo(card, { clipPath: 'inset(18% 0% 18% 0%)', autoAlpha: 0 }, { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, duration: 1.25, ease: 'expo.out' })
      .fromTo(card.querySelectorAll('[data-i]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'expo.out' }, 0.35);
  });

  const b = wedding.bride;
  const g = wedding.groom;

  return (
    <section ref={root} id="invitation" className="relative overflow-hidden bg-ivory px-4 py-20 dk:py-32" aria-label="Wedding invitation">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div data-bg className="absolute inset-[-10%_0]">
          <Picture
            photo={wedding.photos.invitation}
            alt=""
            sizes="100vw"
            className="photo-cover opacity-20"
            style={{ filter: 'grayscale(.35) sepia(.28) contrast(1.05)' }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory/70 to-ivory" />
      </div>

      <div
        data-card
        className="kasavu-border relative z-10 mx-auto max-w-3xl bg-kasavu px-5 py-16 text-center text-ink shadow-[0_40px_80px_-40px_rgba(42,29,21,.45)] sm:px-14 dk:py-24"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(201,160,90,.14), transparent 55%), radial-gradient(circle at 50% 100%, rgba(168,68,42,.06), transparent 50%)',
        }}
      >
        <div className="pointer-events-none absolute inset-3 border border-brass/30" aria-hidden="true" />

        <p data-i lang="ml" className="font-mal text-sm text-laterite">॥ ശ്രീ ഗുരുവായൂരപ്പൻ തുണ ॥</p>
        <div data-i className="mt-6 flex justify-center text-brass">
          <LampMark size={22} />
        </div>
        <h2 data-i className="display mt-6 text-[clamp(1.9rem,4vw,3rem)] italic text-sindoor">With the Blessings of Our Families</h2>
        <p data-i className="mx-auto mt-6 max-w-lg text-[1rem] font-light leading-relaxed text-ink/75">{wedding.invitationText}</p>

        <div className="mt-12 grid items-center gap-8 sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
          <div data-i>
            <p className="display text-[clamp(2.2rem,4.5vw,3.4rem)] text-ink">{b.fullName}</p>
            <p className="mt-2 text-[0.85rem] text-ink/60">{b.parents}</p>
          </div>
          <span data-i className="display text-4xl italic text-brass">&</span>
          <div data-i>
            <p className="display text-[clamp(2.2rem,4.5vw,3.4rem)] text-ink">{g.fullName}</p>
            <p className="mt-2 text-[0.85rem] text-ink/60">{g.parents}</p>
          </div>
        </div>

        <div data-i className="mx-auto mt-14 h-px w-24 bg-brass/60" />

        <dl className="mt-12 grid gap-8 sm:grid-cols-3">
          <div data-i>
            <dt className="eyebrow text-[0.62rem] text-laterite">Date</dt>
            <dd className="display mt-3 text-xl">{wedding.dateDisplay}</dd>
            <dd lang="ml" className="mt-1 font-mal text-xs text-ink/50">{wedding.malayalamDate}</dd>
          </div>
          <div data-i>
            <dt className="eyebrow text-[0.62rem] text-laterite">Muhurtham</dt>
            <dd className="display mt-3 text-xl">{wedding.muhurtham}</dd>
          </div>
          <div data-i>
            <dt className="eyebrow text-[0.62rem] text-laterite">Venue</dt>
            <dd className="display mt-3 text-xl">{wedding.venue.name}</dd>
            <dd className="mt-1 text-xs text-ink/55">{wedding.venue.detail}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
