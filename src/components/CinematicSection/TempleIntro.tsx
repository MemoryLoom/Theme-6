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
    gsap.set('[data-a-sub]', { autoAlpha: 0 });
    const off = onEntered(() => {
      gsap.fromTo('[data-gate]', { scale: 1.12 }, { scale: 1, duration: 2.8, ease: EASE.silk });
      revealWords(titleWords, { delay: 0.5, duration: 1.8 });
      fadeUp('[data-a-sub]', { delay: 1.2 });
    });

    const build = (zoom: number, endDistance: string, scrub: number) => {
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
      tl.to('[data-a]', { yPercent: -40, autoAlpha: 0, duration: 0.25 }, 0)
        .to('[data-a-sub]', { autoAlpha: 0, duration: 0.15 }, 0)
        .to('[data-gate]', { scale: zoom, duration: 0.6, ease: 'power1.in' }, 0)
        .to('[data-gate-wrap]', { autoAlpha: 0, filter: 'blur(6px)', duration: 0.22, ease: EASE.soft }, 0.42)
        .fromTo('[data-approach]', { scale: 1.35 }, { scale: 1.04, duration: 0.6, ease: 'power2.out' }, 0.42)
        .to(bWords, { yPercent: 0, stagger: 0.02, duration: 0.18, ease: 'power3.out' }, 0.62)
        .to('[data-b-sub]', { autoAlpha: 1, y: 0, duration: 0.14 }, 0.74)
        .to({}, { duration: 0.14 }); // hold
    };

    mm.add(MEDIA.desktop, () => build(2.2, '+=240%', 0.9));
    mm.add(MEDIA.mobile, () => build(1.65, '+=135%', 0.55));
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
        alt="Devotees beneath the great pandal, looking toward the sreekovil of Guruvayur temple"
        position="50% 62%"
        priority
        className="photo-cover absolute inset-0 will-change-transform"
        style={{ filter: 'saturate(0.95) sepia(0.08)' }}
      />
      <div data-gate-wrap className="absolute inset-0 will-change-[opacity,filter]">
        <Picture
          photo={wedding.photos.gate}
          data-gate=""
          alt="The red-tiled gopuram of the East Nada entrance, Guruvayur"
          position="50% 34%"
          priority
          className="photo-cover absolute inset-0 origin-[50%_46%] will-change-transform"
        />
      </div>
      <div className="vignette pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-teak/90 to-transparent" />

      {/* Title A */}
      <div data-a className="absolute inset-x-0 bottom-[12svh] px-6 text-center">
        <p data-a-sub className="eyebrow mb-5 text-brass-soft">Chapter I · Guruvayur</p>
        <SplitText as="h2" text="A Sacred Place,|A Beautiful Beginning" className="display text-[clamp(2.6rem,7vw,6.5rem)] text-ivory photo-text" />
      </div>

      {/* Title B */}
      <div data-b className="absolute inset-x-0 bottom-[12svh] px-6 text-center">
        <SplitText as="h3" text="Through the East Nada,|where every journey begins" className="display text-[clamp(2.2rem,5.6vw,5.2rem)] italic text-ivory photo-text" />
        <p data-b-sub className="mx-auto mt-6 max-w-md text-[0.95rem] leading-relaxed font-light text-kasavu/80">
          For generations, Kerala families have tied the thali before Guruvayurappan. Ours begins here too.
        </p>
      </div>
    </section>
  );
}
