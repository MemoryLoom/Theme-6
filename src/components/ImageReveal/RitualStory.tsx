import { useRef } from 'react';
import { MEDIA, gsap, revealOnScroll } from '../../animations/gsapAnimations';
import { photo } from '../../config/photos';
import { useGsapScene } from '../../hooks/useGsapScene';
import { Picture } from '../ui/Picture';

const RITUALS = [
  { mal: 'താലികെട്ട്', name: 'Thalikettu', text: 'Before Guruvayurappan, the groom ties the thali — a moment that lasts seconds and binds two families for life.', img: photo('facade-detail') },
  { mal: 'മാലമാറ്റൽ', name: 'Maala Maattal', text: 'Jasmine and thulasi garlands are exchanged, the first gift between bride and groom.', img: photo('mandapam') },
  { mal: 'പുടവകൊട', name: 'Pudavakoda', text: 'The groom offers the bride a kasavu pudava — a promise of care, wrapped in gold-bordered cotton.', img: photo('deepastambham') },
  { mal: 'കന്യാദാനം', name: 'Kanyadanam', text: 'Her father places her hand in his, and the families walk out of the nada together.', img: photo('temple-approach') },
];

/** Sticky photograph with changing text — the rituals of a Guruvayur wedding, one breath at a time. */
export function RitualStory() {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (mm, el) => {
    const steps = gsap.utils.toArray<HTMLElement>('[data-step]', el);
    const layers = gsap.utils.toArray<HTMLElement>('[data-layer]', el);
    revealOnScroll(el, '[data-intro]', 'fade', 'top 75%');

    mm.add(MEDIA.desktop, () => {
      gsap.set(layers, { autoAlpha: 0, scale: 1.08 });
      gsap.set(layers[0], { autoAlpha: 1, scale: 1 });
      let current = 0;
      const show = (i: number) => {
        if (i === current) return;
        gsap.to(layers[current], { autoAlpha: 0, scale: 1.04, duration: 1.2, ease: 'power2.inOut' });
        gsap.fromTo(layers[i], { autoAlpha: 0, scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: 1.6, ease: 'power2.out' });
        current = i;
      };
      steps.forEach((step, i) => {
        gsap.fromTo(step.children, { autoAlpha: 0.12 }, {
          autoAlpha: 1,
          stagger: 0.05,
          scrollTrigger: { trigger: step, start: 'top 65%', end: 'bottom 35%', toggleActions: 'play reverse play reverse' },
        });
        gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && show(i) } });
      });
    });

    mm.add(`${MEDIA.mobile}, ${MEDIA.reduced}`, () => {
      steps.forEach((step) => {
        const frame = step.querySelector('[data-m-img]');
        if (frame) {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(14% 4% 14% 4% round 16px)', scale: 1.05 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              scale: 1,
              duration: 1.2,
              ease: 'expo.out',
              scrollTrigger: { trigger: step, start: 'top 85%', once: true },
            },
          );
        }
        revealOnScroll(step, step.querySelectorAll('[data-m]'), 'fade', 'top 82%');
      });
    });
  });

  return (
    <section ref={root} className="relative bg-teak-2 text-kasavu" aria-label="Wedding rituals at Guruvayur">
      <div data-intro className="mx-auto max-w-3xl px-5 pb-8 pt-20 text-center sm:px-6 dk:pb-0 dk:pt-36">
        <p className="eyebrow text-brass">The Rituals</p>
        <p className="display mt-4 text-[clamp(2.1rem,5.2vw,3.8rem)] text-ivory sm:mt-5">A few sacred minutes before the nada</p>
      </div>

      <div className="dk:grid dk:grid-cols-2">
        <div className="sticky top-0 hidden h-[100svh] items-center justify-center p-[6vh_4vw] dk:flex">
          <div className="relative h-full w-full overflow-hidden">
            {RITUALS.map((r, i) => (
              <div key={r.name} data-layer className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}>
                <Picture photo={r.img} alt={r.name} sizes="50vw" className="photo-cover" />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-teak/50 to-transparent" />
          </div>
        </div>

        <div className="space-y-8 px-4 pb-20 sm:px-6 dk:space-y-0 dk:px-[5vw] dk:pb-[30svh]">
          {RITUALS.map((r, i) => (
            <article
              key={r.name}
              data-step
              className="flex flex-col justify-center rounded-2xl border border-brass/20 bg-teak/55 p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.65)] sm:p-6 dk:min-h-[80svh] dk:rounded-none dk:border-0 dk:bg-transparent dk:p-0 dk:shadow-none"
            >
              <div data-m-img className="relative mb-6 aspect-[16/11] overflow-hidden rounded-xl border border-brass/25 dk:hidden">
                <Picture photo={r.img} alt={r.name} sizes="92vw" className="photo-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teak/70 via-transparent to-transparent" />
                <span className="eyebrow absolute bottom-3 left-3.5 rounded-full border border-brass/35 bg-teak/75 px-3 py-1 text-[0.56rem] text-brass-soft backdrop-blur-sm">
                  0{i + 1} / 0{RITUALS.length}
                </span>
              </div>
              <span data-m className="eyebrow hidden text-brass/80 dk:inline">0{i + 1} / 0{RITUALS.length}</span>
              <p data-m lang="ml" className="font-mal text-lg text-brass-soft/90 dk:mt-6 dk:text-xl">{r.mal}</p>
              <h3 data-m className="display mt-1.5 text-[clamp(2.25rem,5.5vw,4.8rem)] text-ivory dk:mt-2">{r.name}</h3>
              <p data-m className="mt-3.5 max-w-md text-[0.95rem] font-light leading-relaxed text-kasavu/75 dk:mt-6 dk:text-[1rem]">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
