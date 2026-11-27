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
      steps.forEach((step) => revealOnScroll(step, step.querySelectorAll('[data-m]'), 'fade', 'top 80%'));
    });
  });

  return (
    <section ref={root} className="relative bg-teak-2 text-kasavu" aria-label="Wedding rituals at Guruvayur">
      <div data-intro className="mx-auto max-w-3xl px-6 pb-10 pt-28 text-center dk:pb-0 dk:pt-36">
        <p className="eyebrow text-brass">The Rituals</p>
        <p className="display mt-5 text-[clamp(2rem,4.2vw,3.8rem)] text-ivory">A few sacred minutes before the nada</p>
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

        <div className="px-6 pb-24 dk:px-[5vw] dk:pb-[30svh]">
          {RITUALS.map((r, i) => (
            <article key={r.name} data-step className="flex flex-col justify-center py-14 dk:min-h-[80svh] dk:py-0">
              <div data-m className="mb-8 aspect-[4/5] overflow-hidden dk:hidden">
                <Picture photo={r.img} alt={r.name} sizes="100vw" className="photo-cover" />
              </div>
              <span data-m className="eyebrow text-brass/80">0{i + 1} / 0{RITUALS.length}</span>
              <p data-m lang="ml" className="mt-6 font-mal text-xl text-brass-soft/90">{r.mal}</p>
              <h3 data-m className="display mt-2 text-[clamp(2.6rem,5vw,4.8rem)] text-ivory">{r.name}</h3>
              <p data-m className="mt-6 max-w-md text-[1rem] font-light leading-relaxed text-kasavu/70">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
