import { motion } from 'framer-motion';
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

/** Minimal navigation: monogram, a few chapter links, RSVP. Hides while scrolling down, returns on scroll up. */
export const Navigation = memo(function Navigation({ visible }: { visible: boolean }) {
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!lenis) return;
    let last = 0;
    const onScroll = ({ scroll }: { scroll: number }) => {
      const down = scroll > last;
      if (Math.abs(scroll - last) > 6) setHidden(down && scroll > 200);
      last = scroll;
    };
    lenis.on('scroll', onScroll);
    return () => lenis.off('scroll', onScroll);
  }, [lenis]);

  const go = (id: string) => lenis?.scrollTo(`#${id}`, { duration: 2.2 });

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={visible ? { opacity: hidden ? 0 : 1, y: hidden ? -24 : 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 mix-blend-difference"
      style={{ pointerEvents: visible && !hidden ? 'auto' : 'none' }}
    >
      <nav className="flex items-center justify-between px-5 py-5 text-[#f6efe2] md:px-10 md:py-7" aria-label="Main">
        <button onClick={() => lenis?.scrollTo(0, { duration: 2.5 })} className="display text-2xl italic" aria-label="Back to top">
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
        <button onClick={() => go('rsvp')} className="eyebrow border border-current px-4 py-2 text-[0.6rem]">
          RSVP
        </button>
      </nav>
    </motion.header>
  );
});
