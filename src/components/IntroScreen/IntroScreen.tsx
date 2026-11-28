import { ArrowRight } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { EASE, gsap, revealWords } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { LampMark } from '../ui/Ornament';
import { Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

interface Props {
  onEnter: () => void;
  onExited: () => void;
}

/** Full-screen opening frame: Ken Burns sunset over the temple, staged title reveal, and the threshold transition. */
export function IntroScreen({ onEnter, onExited }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const kenBurns = useRef<gsap.core.Tween | null>(null);
  const leaving = useRef(false);

  useLayoutEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reduce) {
        kenBurns.current = gsap.fromTo(
          img.current,
          { scale: 1.22, xPercent: -1.5 },
          { scale: 1.04, xPercent: 1.5, duration: 18, ease: 'none' },
        );
      }
      const tl = gsap.timeline({ delay: 0.15 });
      tl.fromTo('[data-veil]', { autoAlpha: 1 }, { autoAlpha: 0, duration: 1.4, ease: EASE.soft })
        .fromTo('[data-lamp]', { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.45)
        .add(revealWords(el.querySelectorAll('[data-title] .split-word'), { duration: 1.2 }), 0.6)
        .fromTo('[data-blessing]', { autoAlpha: 0, letterSpacing: '0.55em' }, { autoAlpha: 1, letterSpacing: '0.35em', duration: 1.3, ease: EASE.silk }, 0.85)
        .add(revealWords(el.querySelectorAll('[data-names] .split-word'), { duration: 1.3, stagger: 0.08 }), 1.05)
        .fromTo('[data-date], [data-cta]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.14, ease: EASE.silk }, 1.55);
      if (reduce) tl.progress(1);
    }, el);
    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    if (leaving.current) return;
    leaving.current = true;
    onEnter();
    const el = root.current!;
    kenBurns.current?.pause();
    gsap
      .timeline({ onComplete: onExited })
      .to(el.querySelectorAll('[data-cta], [data-date]'), { autoAlpha: 0, y: 12, duration: 0.35, ease: 'power2.in', stagger: 0.04 })
      .to(el.querySelectorAll('.split-word'), { yPercent: -110, duration: 0.55, ease: 'power3.in', stagger: 0.02 }, 0.06)
      .to(el.querySelectorAll('[data-blessing], [data-lamp]'), { autoAlpha: 0, duration: 0.35 }, 0.06)
      .to(img.current, { scale: 1.45, filter: 'brightness(1.45) saturate(1.08)', duration: 1.15, ease: 'power2.in' }, 0.2)
      .to('[data-flare]', { autoAlpha: 1, duration: 0.7, ease: 'power2.in' }, 0.65)
      .to(el, { autoAlpha: 0, duration: 0.65, ease: EASE.soft }, 1.15);
  };

  return (
    <div ref={root} className="fixed inset-0 z-[70] h-[100svh] overflow-hidden bg-teak" role="dialog" aria-label="Wedding invitation welcome">
      <Picture
        ref={img}
        photo={wedding.photos.intro}
        alt="Guruvayur Sri Krishna Temple at sunset, the deepastambham rising above the crowd"
        priority
        position="50% 42%"
        className="photo-cover absolute inset-0 will-change-transform"
        style={{ filter: 'saturate(1.04) contrast(1.04)' }}
      />
      <div className="vignette absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-teak via-teak/55 to-teak/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_62%,rgba(20,12,8,.55),transparent)]" />
      <div data-flare className="invisible absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#fff3d6_0%,#e3c78f_35%,#1f140e_100%)]" />
      <div data-veil className="absolute inset-0 bg-teak" />

      <div className="relative flex h-full flex-col items-center justify-end px-5 pb-[max(2.75rem,calc(env(safe-area-inset-bottom)+1.5rem))] pt-[max(1.5rem,env(safe-area-inset-top))] text-center md:px-6 md:pb-[10svh]">
        <div data-lamp className="invisible mb-auto mt-[5svh] text-brass-soft/90 md:mt-[8svh]">
          <LampMark size={26} />
        </div>

        <SplitText as="p" data-title text="An Eternal Beginning" className="display photo-text text-2xl italic text-brass-soft md:text-4xl" />
        <p data-blessing className="eyebrow invisible mt-3 text-[0.62rem] text-kasavu/80 md:mt-4 md:text-[0.7rem]">
          With the blessings of our families
        </p>

        <h1 data-names className="display photo-text mt-5 text-[clamp(3.2rem,13.5vw,10.5rem)] text-ivory md:mt-8">
          <SplitText text={`${wedding.bride.name}|& ${wedding.groom.name}`} lineClassName="dk:inline-block dk:px-[0.12em]" />
        </h1>

        <p data-date className="eyebrow invisible mt-5 text-[0.64rem] text-kasavu/85 md:mt-8 md:text-[0.7rem]">
          {wedding.dateDisplay}
        </p>

        <button data-cta onClick={handleEnter} className="btn-ghost invisible mt-8 w-full max-w-[300px] sm:w-auto sm:max-w-none md:mt-12">
          Enter Wedding Invitation <ArrowRight size={14} strokeWidth={1.25} />
        </button>
      </div>
    </div>
  );
}
