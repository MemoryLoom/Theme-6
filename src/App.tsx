import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './animations/gsapAnimations';
import { AmbientAudio } from './components/AudioPlayer/ambientAudio';
import { AudioPlayer } from './components/AudioPlayer/AudioPlayer';
import { Announcement } from './components/CinematicSection/Announcement';
import { TempleIntro } from './components/CinematicSection/TempleIntro';
import { CoupleSection } from './components/CoupleSection/CoupleSection';
import { Finale } from './components/Footer/Finale';
import { Gallery } from './components/Gallery/Gallery';
import { ArchitectureStory } from './components/ImageReveal/ArchitectureStory';
import { RitualStory } from './components/ImageReveal/RitualStory';
import { IntroScreen } from './components/IntroScreen/IntroScreen';
import { InvitationCard } from './components/InvitationCard/InvitationCard';
import { Navigation } from './components/Navigation/Navigation';
import { RSVP } from './components/RSVP/RSVP';
import { WeddingDetails } from './components/WeddingDetails/WeddingDetails';
import { wedding } from './config/weddingData';
import { emitEntered } from './hooks/useEnteredEvent';
import { useLenis } from './hooks/useLenis';

export default function App() {
  const lenis = useLenis();
  const [entered, setEntered] = useState(false);
  const [introGone, setIntroGone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const audio = useRef<AmbientAudio | null>(null);

  // Lock the page behind the intro.
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.body.classList.toggle('locked', !entered);
  }, [entered]);

  // Recalculate scroll scenes once fonts and photographs have settled.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  // Pause music when the tab is hidden; resume when it returns.
  useEffect(() => {
    const onVis = () => {
      if (!audio.current || !playing) return;
      if (document.hidden) audio.current.pause();
      else audio.current.play();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [playing]);

  useEffect(() => () => audio.current?.destroy(), []);

  const handleEnter = useCallback(() => {
    // Music only ever starts from this click — never autoplays.
    if (wedding.audio.enabled) {
      audio.current = new AmbientAudio(wedding.audio.src, wedding.audio.volume);
      audio.current.play().then(() => setPlaying(audio.current?.playing ?? false));
    }
  }, []);

  const handleExited = useCallback(() => {
    setEntered(true);
    setIntroGone(true);
    lenis?.start();
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      emitEntered();
    });
  }, [lenis]);

  const togglePlay = useCallback(() => {
    const a = audio.current ?? (audio.current = new AmbientAudio(wedding.audio.src, wedding.audio.volume));
    if (a.playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(a.playing));
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      audio.current?.setMuted(!m);
      return !m;
    });
  }, []);

  return (
    <div className="grain">
      {!introGone && <IntroScreen onEnter={handleEnter} onExited={handleExited} />}
      <Navigation visible={entered} />
      <main>
        <TempleIntro />
        <ArchitectureStory />
        <RitualStory />
        <Announcement />
        <CoupleSection />
        <InvitationCard />
        <WeddingDetails />
        <Gallery />
        <RSVP />
      </main>
      <Finale />
      <AudioPlayer visible={entered && wedding.audio.enabled} playing={playing} muted={muted} onToggle={togglePlay} onMute={toggleMute} />
    </div>
  );
}
