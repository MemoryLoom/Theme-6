import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { memo, useEffect, useState } from 'react';
import { wedding } from '../../config/weddingData';
import { useLenis } from '../../hooks/useLenis';

const LINKS = [
  { id: 'temple', label: 'Temple' },
  { id: 'couple', label: 'Couple' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'details', label: 'Details' },
  { id: 'gallery', label: 'Gallery' },
];

/** Minimal navigation with a mobile drawer, scroll progress bar, and hide-on-scroll-down. */
export const Navigation = memo(function Navigation({ visible }: { visible: boolean }) {
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!lenis) return;
    let last = 0;
    const onScroll = ({ scroll, progress: p }: { scroll: number; progress: number }) => {
      setProgress(p);
      if (menuOpen) return;
      const down = scroll > last;
      if (Math.abs(scroll - last) > 8) setHidden(down && scroll > 180);
      last = scroll;
    };
    lenis.on('scroll', onScroll);
    return () => lenis.off('scroll', onScroll);
  }, [lenis, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    const mobile = window.innerWidth < 900;
    lenis?.scrollTo(`#${id}`, { duration: mobile ? 1.1 : 1.8 });
  };

  const scrollTop = () => {
    setMenuOpen(false);
    const mobile = window.innerWidth < 900;
    lenis?.scrollTo(0, { duration: mobile ? 1.2 : 2 });
  };

  return (
    <>
      {/* Subtle top reading progress bar */}
      {visible && (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] bg-transparent" aria-hidden="true">
          <div
            className="h-full origin-left bg-brass/80 transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
          />
        </div>
      )}

      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={visible ? { opacity: hidden && !menuOpen ? 0 : 1, y: hidden && !menuOpen ? -24 : 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 ${menuOpen ? '' : 'dk:mix-blend-difference'}`}
        style={{ pointerEvents: visible && (!hidden || menuOpen) ? 'auto' : 'none' }}
      >
        <nav
          className="flex items-center justify-between bg-gradient-to-b from-teak/70 to-transparent px-4 pb-3 pt-[max(0.9rem,env(safe-area-inset-top))] text-[#f6efe2] dk:bg-none dk:px-10 dk:py-7"
          aria-label="Main"
        >
          <button
            onClick={scrollTop}
            className="display flex min-h-[44px] min-w-[44px] items-center text-2xl italic active:opacity-70"
            aria-label="Back to top"
          >
            {wedding.bride.name[0]}
            <span className="mx-1 text-base not-italic opacity-70">&</span>
            {wedding.groom.name[0]}
          </button>

          <ul className="hidden items-center gap-9 dk:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className="eyebrow text-[0.62rem] opacity-80 transition-opacity hover:opacity-100">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => go('rsvp')}
              className="eyebrow flex min-h-[40px] items-center border border-current/70 px-4 py-2 text-[0.6rem] transition-colors active:scale-95 dk:min-h-0"
            >
              RSVP
            </button>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-kasavu/25 bg-teak/50 backdrop-blur-md transition-colors active:scale-95 dk:hidden"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-teak/92 backdrop-blur-md dk:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-center px-8 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="eyebrow mb-6 text-[0.6rem] text-brass/80">Jump to chapter</p>
              <ul className="divide-y divide-kasavu/10">
                {[...LINKS, { id: 'rsvp', label: 'RSVP' }].map((l, i) => (
                  <li key={l.id}>
                    <button
                      onClick={() => go(l.id)}
                      className="flex w-full items-baseline justify-between py-4 text-left text-ivory transition-colors active:text-brass-soft"
                    >
                      <span className="display text-3xl">{l.label}</span>
                      <span className="eyebrow text-[0.58rem] text-brass/65">0{i + 1}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-10 font-display text-base italic text-kasavu/60">
                {wedding.bride.name} &amp; {wedding.groom.name} · {wedding.dateShort}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});
