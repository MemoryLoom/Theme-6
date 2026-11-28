import { ArrowUp } from 'lucide-react';
import { useRef } from 'react';
import { MEDIA, gsap } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { useLenis } from '../../hooks/useLenis';
import { LampMark } from '../ui/Ornament';
import { Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

/** Closing frame — the sunset temple again (a film bookend), the final words, and a fade to black. */
export function Finale() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useGsapScene(root, (mm, el) => {
    const words = el.querySelectorAll('[data-final] .split-word');
    const build = (endDistance: string, scrub: number) => {
      gsap.set(words, { yPercent: 115 });
      gsap.set('[data-names], [data-date]', { autoAlpha: 0, y: 20 });
      gsap.set('[data-gratitude]', { autoAlpha: 0 });
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el.querySelector('[data-stage]'), start: 'top top', end: endDistance, pin: true, scrub, anticipatePin: 1 },
        })
        .fromTo('[data-stage] img', { scale: 1.3 }, { scale: 1, duration: 0.6, ease: 'power1.out' }, 0)
        .to(words, { yPercent: 0, stagger: 0.015, duration: 0.15, ease: 'power3.out' }, 0.08)
        .to('[data-names]', { autoAlpha: 1, y: 0, duration: 0.1 }, 0.22)
        .to('[data-date]', { autoAlpha: 1, y: 0, duration: 0.1 }, 0.28)
        .to('[data-copy]', { autoAlpha: 0, y: -30, duration: 0.12 }, 0.55)
        .to('[data-black]', { autoAlpha: 1, duration: 0.25, ease: 'power1.inOut' }, 0.55)
        .to('[data-gratitude]', { autoAlpha: 1, duration: 0.15 }, 0.72)
        .to({}, { duration: 0.12 });
    };
    mm.add(MEDIA.desktop, () => build('+=200%', 0.9));
    mm.add(MEDIA.mobile, () => build('+=120%', 0.55));
    mm.add(MEDIA.reduced, () => gsap.set('[data-gratitude]', { autoAlpha: 0 }));
  });

  return (
    <footer ref={root} className="relative bg-black" aria-label="Closing">
      <div data-stage className="relative h-[100svh] overflow-hidden">
        <Picture
          photo={wedding.photos.finale}
          alt="Guruvayur temple glowing at dusk"
          position="50% 42%"
          className="photo-cover will-change-transform"
          style={{ filter: 'saturate(1.04) contrast(1.05)' }}
        />
        <div className="vignette absolute inset-0" />
        <div className="absolute inset-0 bg-teak/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_50%,rgba(20,12,8,.6),transparent)]" />
        <div data-black className="invisible absolute inset-0 bg-black" />

        <div data-copy className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory">
          <SplitText as="p" data-final text="Your Presence Will|Make Our Day Special" className="display photo-text text-[clamp(2.4rem,6vw,5.6rem)]" />
          <p data-names className="display photo-text mt-10 text-[clamp(1.8rem,3.4vw,3rem)] italic text-brass-soft">
            {wedding.bride.name} &amp; {wedding.groom.name}
          </p>
          <p data-date className="eyebrow mt-5 text-kasavu/80">{wedding.dateDisplay}</p>
        </div>

        <div data-gratitude className="absolute inset-0 flex flex-col items-center justify-center gap-8 text-center">
          <div className="text-brass/80"><LampMark size={24} /></div>
          <p className="display text-[clamp(2rem,4.5vw,4rem)] italic text-brass-soft">With Love and Gratitude</p>
          <p className="eyebrow text-kasavu/50">The families of {wedding.bride.name} &amp; {wedding.groom.name}</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 bg-black px-6 pb-[max(6rem,calc(env(safe-area-inset-bottom)+4.5rem))] pt-10 text-center text-kasavu/40 md:pb-12">
        <button
          onClick={() => lenis?.scrollTo(0, { duration: window.innerWidth < 900 ? 1.4 : 2.2 })}
          className="eyebrow flex min-h-[44px] items-center gap-2 px-4 text-[0.6rem] text-kasavu/65 hover:text-brass-soft active:opacity-75"
        >
          <ArrowUp size={13} strokeWidth={1.25} /> Back to the beginning
        </button>
        <p className="text-[0.7rem] tracking-wide">{wedding.credits}</p>
      </div>
    </footer>
  );
}
