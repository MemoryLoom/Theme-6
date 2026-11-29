import { ChevronDown } from 'lucide-react';
import { useRef } from 'react';
import { EASE, MEDIA, fadeUp, gsap, revealWords } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { onEntered } from '../../hooks/useEnteredEvent';
import { Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

/**
 * Scene 1 — "A Sacred Place, A Beautiful Beginning".
 * Pinned: the camera pushes through the East Nada gopuram, which dissolves into the view under the
 * pandal toward the sreekovil — the feeling of physically walking into the temple.
 */
export function TempleIntro() {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (mm, el) => {
    const titleWords = el.querySelectorAll('[data-a] .split-word');
    const bWords = el.querySelectorAll('[data-b] .split-word');

    // Arrival reveal once the guest steps in from the intro.
    gsap.set(titleWords, { yPercent: 115 });
    gsap.set('[data-a-sub], [data-scroll-cue]', { autoAlpha: 0 });
    const off = onEntered(() => {
      gsap.fromTo('[data-gate]', { scale: 1.12 }, { scale: 1, duration: 2.6, ease: EASE.silk });
      revealWords(titleWords, { delay: 0.45, duration: 1.6 });
      fadeUp('[data-a-sub]', { delay: 1.05 });
      fadeUp('[data-scroll-cue]', { delay: 1.45 });
    });

    const build = (zoom: number, endDistance: string, scrub: number, useBlur: boolean) => {
      gsap.set(bWords, { yPercent: 115 });
      gsap.set('[data-b-sub]', { autoAlpha: 0, y: 20 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: endDistance,
          pin: true,
          scrub,
          anticipatePin: 1,
        },
      });
      tl.to('[data-a]', { yPercent: -35, autoAlpha: 0, duration: 0.24 }, 0)
        .to('[data-a-sub], [data-scroll-cue]', { autoAlpha: 0, duration: 0.14 }, 0)
        .to('[data-gate]', { scale: zoom, duration: 0.58, ease: 'power1.in' }, 0)
        .to(
          '[data-gate-wrap]',
          useBlur
            ? { autoAlpha: 0, filter: 'blur(6px)', duration: 0.22, ease: EASE.soft }
            : { autoAlpha: 0, duration: 0.24, ease: EASE.soft },
          0.4,
        )
        .fromTo('[data-approach]', { scale: 1.28 }, { scale: 1.02, duration: 0.58, ease: 'power2.out' }, 0.4)
        .to(bWords, { yPercent: 0, stagger: 0.02, duration: 0.18, ease: 'power3.out' }, 0.6)
        .to('[data-b-sub]', { autoAlpha: 1, y: 0, duration: 0.14 }, 0.72)
        .to({}, { duration: 0.14 }); // hold
    };

    mm.add(MEDIA.desktop, () => build(2.2, '+=220%', 0.85, true));
    mm.add(MEDIA.mobile, () => build(1.55, '+=115%', 0.35, false));
    mm.add(MEDIA.reduced, () => {
      gsap.set('[data-gate-wrap], [data-b]', { autoAlpha: 0 });
    });
    return () => off();
  });

  return (
    <section ref={root} id="temple" className="relative h-[100svh] overflow-hidden bg-teak" aria-label="A sacred place">
      <Picture
        photo={wedding.photos.approach}
        data-approach=""
        alt="Sacred Nilavilakku and Guruvayurappan mural at Guruvayur temple"
        position="50% 50%"
        priority
        className="photo-cover absolute inset-0 will-change-transform"
        style={{ filter: 'saturate(0.98) sepia(0.05)' }}
      />
      <div data-gate-wrap className="absolute inset-0 will-change-[opacity]">
        <Picture
          photo={wedding.photos.gate}
          data-gate=""
          alt="The illuminated East Nada entrance of Guruvayur Sri Krishna Temple"
          position="50% 42%"
          priority
          className="photo-cover absolute inset-0 origin-[50%_46%] will-change-transform"
        />
      </div>
      <div className="vignette pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-teak via-teak/65 to-transparent" />

      {/* Title A */}
      <div data-a className="absolute inset-x-0 bottom-[13svh] px-5 text-center sm:px-6">
        <p data-a-sub className="eyebrow mb-4 text-[0.62rem] text-brass-soft sm:mb-5 sm:text-[0.7rem]">Chapter I · Guruvayur</p>
        <SplitText as="h2" text="A Sacred Place,|A Beautiful Beginning" className="display text-[clamp(2.35rem,7.8vw,6.5rem)] text-ivory photo-text" />
      </div>

      {/* Tactile mobile scroll cue */}
      <div
        data-scroll-cue
        className="pointer-events-none absolute inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col items-center gap-1 text-brass-soft/80"
        aria-hidden="true"
      >
        <span className="eyebrow text-[0.52rem] tracking-[0.34em]">Scroll to enter</span>
        <ChevronDown size={15} strokeWidth={1.5} className="animate-bounce" />
      </div>

      {/* Title B */}
      <div data-b className="pointer-events-none absolute inset-x-0 bottom-[11svh] px-5 text-center sm:bottom-[12svh] sm:px-6">
        <SplitText as="h3" text="Through the East Nada,|where every journey begins" className="display text-[clamp(2.05rem,6.2vw,5.2rem)] italic text-ivory photo-text" />
        <p data-b-sub className="mx-auto mt-4 max-w-md text-[0.92rem] font-light leading-relaxed text-kasavu/85 sm:mt-6 sm:text-[0.95rem]">
          For generations, Kerala families have tied the thali before Guruvayurappan. Ours begins here too.
        </p>
      </div>
    </section>
  );
}
