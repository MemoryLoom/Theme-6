import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { memo } from 'react';

interface Props {
  visible: boolean;
  playing: boolean;
  muted: boolean;
  onToggle: () => void;
  onMute: () => void;
}

/** Floating music controls — play/pause and mute, with a live equaliser while playing. */
export const AudioPlayer = memo(function AudioPlayer({ visible, playing, muted, onToggle, onMute }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-1 rounded-full border border-brass-soft/30 bg-teak/60 p-1 text-kasavu backdrop-blur-md md:bottom-8 md:right-8"
        >
          <button
            onClick={onToggle}
            className="flex h-10 items-center gap-2.5 rounded-full pl-3 pr-4 transition-colors hover:bg-kasavu/10"
            aria-label={playing ? 'Pause music' : 'Play music'}
          >
            {playing ? <Pause size={14} strokeWidth={1.5} /> : <Play size={14} strokeWidth={1.5} />}
            <span className="flex h-3 items-end gap-[3px]" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="w-[2px] bg-brass-soft"
                  animate={playing && !muted ? { height: ['30%', '100%', '45%', '80%', '30%'] } : { height: '30%' }}
                  transition={{ duration: 1.6 + i * 0.25, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
                />
              ))}
            </span>
          </button>
          <button
            onClick={onMute}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-kasavu/10"
            aria-label={muted ? 'Unmute music' : 'Mute music'}
          >
            {muted ? <VolumeX size={15} strokeWidth={1.5} /> : <Volume2 size={15} strokeWidth={1.5} />}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
