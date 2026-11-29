import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { useLenis } from '../../hooks/useLenis';
import { PhotoPlaceholder, Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';
import { revealOnScroll } from '../../animations/gsapAnimations';

const ITEMS = wedding.gallery;
const VIEWABLE = ITEMS.map((it, i) => (it.img ? i : -1)).filter((i) => i >= 0);

/** Masonry gallery with hover zoom, scroll reveals and a full-screen viewer (keyboard + swipe). */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [open, setOpen] = useState<number | null>(null); // index into VIEWABLE

  useGsapScene(root, (_mm, el) => {
    revealOnScroll(el, el.querySelectorAll('[data-head] .split-word'), 'words', 'top 75%');
    gsap.utils.toArray<HTMLElement>('[data-tile]', el).forEach((tile) => {
      gsap.fromTo(tile, { autoAlpha: 0, y: 60, clipPath: 'inset(8% 0% 0% 0%)' }, {
        autoAlpha: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: tile, start: 'top 92%', once: true },
      });
    });
  });

  const go = useCallback((dir: 1 | -1) => setOpen((o) => (o === null ? o : (o + dir + VIEWABLE.length) % VIEWABLE.length)), []);

  useEffect(() => {
    if (open === null) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lenis?.start();
    };
  }, [open, go, lenis]);

  const current = open !== null ? ITEMS[VIEWABLE[open]] : null;

  return (
    <section ref={root} id="gallery" className="relative bg-ivory px-4 py-20 text-ink dk:px-[6vw] dk:py-40" aria-label="Gallery">
      <header className="mx-auto mb-12 max-w-2xl text-center dk:mb-24">
        <p className="eyebrow text-laterite">Chapter V · Moments</p>
        <SplitText as="h2" data-head text="A gallery of|light & memory" className="display mt-5 text-[clamp(2.4rem,6vw,5.4rem)] dk:mt-6" />
      </header>

      <div className="columns-2 gap-3 sm:gap-4 dk:columns-3 dk:gap-6">
        {ITEMS.map((item, i) => {
          const viewIndex = VIEWABLE.indexOf(i);
          return (
            <figure
              key={i}
              data-tile
              className="group relative mb-3.5 break-inside-avoid overflow-hidden rounded-xl border border-brass/25 bg-kasavu/55 p-1.5 shadow-[0_14px_32px_-18px_rgba(42,29,21,0.28)] dk:mb-6 dk:rounded-none dk:border-0 dk:bg-transparent dk:p-0 dk:shadow-none"
            >
              {item.img ? (
                <button
                  className="relative block w-full cursor-zoom-in overflow-hidden rounded-lg dk:rounded-none"
                  onClick={() => setOpen(viewIndex)}
                  aria-label={`Open ${item.label}`}
                >
                  <Picture
                    photo={item.img}
                    alt={item.label}
                    sizes="(min-width: 900px) 30vw, 48vw"
                    className="w-full transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-active:scale-[1.03]"
                  />
                </button>
              ) : (
                <PhotoPlaceholder label={item.label} className="aspect-[3/4] w-full" />
              )}
              <figcaption className="pointer-events-none flex flex-col gap-0.5 px-1 pt-2.5 pb-1 text-[0.75rem] text-ink/60 sm:flex-row sm:items-baseline sm:justify-between dk:px-0 dk:pt-3">
                <span className="font-display text-[0.95rem] leading-tight italic text-ink/85 sm:text-base">{item.label}</span>
                <span className="eyebrow text-[0.5rem] text-laterite/80 sm:text-[0.55rem] sm:text-ink/60">{item.kind}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <AnimatePresence>
        {current?.img && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-teak/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.label}
          >
            <AnimatePresence mode="wait">
              <motion.figure
                key={open}
                className="relative flex max-h-[86svh] max-w-[92vw] flex-col items-center"
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <Picture photo={current.img} alt={current.label} priority className="max-h-[78svh] w-auto object-contain" />
                <figcaption className="mt-4 font-display text-lg italic text-kasavu/80">{current.label}</figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              className="absolute right-3 top-[max(1rem,env(safe-area-inset-top))] flex h-12 w-12 items-center justify-center rounded-full bg-teak/50 text-kasavu/90 backdrop-blur-sm hover:text-ivory active:scale-95 sm:right-4"
              onClick={() => setOpen(null)}
              aria-label="Close viewer"
            >
              <X strokeWidth={1.5} />
            </button>
            <button className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-kasavu/70 hover:text-ivory sm:flex" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photograph">
              <ChevronLeft strokeWidth={1} size={32} />
            </button>
            <button className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-kasavu/70 hover:text-ivory sm:flex" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photograph">
              <ChevronRight strokeWidth={1} size={32} />
            </button>
            <div
              className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] flex items-center gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full border border-kasavu/20 text-kasavu/80 active:scale-95 sm:hidden"
                onClick={() => go(-1)}
                aria-label="Previous photograph"
              >
                <ChevronLeft strokeWidth={1.5} size={20} />
              </button>
              <p className="eyebrow text-[0.6rem] text-kasavu/65">
                {(open ?? 0) + 1} / {VIEWABLE.length}
              </p>
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full border border-kasavu/20 text-kasavu/80 active:scale-95 sm:hidden"
                onClick={() => go(1)}
                aria-label="Next photograph"
              >
                <ChevronRight strokeWidth={1.5} size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
