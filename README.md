# An Eternal Beginning — Guruvayur Wedding Invitation

A cinematic, scroll-driven wedding invitation built with React, TypeScript, Vite, Tailwind CSS v4, GSAP ScrollTrigger, Lenis and Framer Motion. No 3D or WebGL.

## Run it

```bash
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build
```

Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages). Asset paths are relative, so it also works from a sub-folder.

## Edit the invitation

Everything lives in **`src/config/weddingData.ts`**: names, families, date and countdown target, muhurtham, venue and Maps links, schedule, invitation text, gallery, music and RSVP backend. Lines marked `PLACEHOLDER` are sample content.

### Photographs
1. Put photos in `photos-original/`. To swap a temple shot, keep the same file name.
2. Run `npm run images`. This makes 720 px and 1600 px WebP versions in `src/assets/images/`.
3. Refer to a photo in the config as `photo('file-name-without-extension')`.

For the bride, groom and family placeholders, add e.g. `bride.jpg`, run `npm run images`, then set `bride.photo: photo('bride')` and replace the `img: null` gallery entries.

**Tip:** the current temple photos are 735–1122 px wide. Full-screen scenes look much sharper with originals at 2000 px or more.

### Music
Put a track in `src/assets/audio/`, import it at the top of `weddingData.ts` (`import song from '../assets/audio/song.mp3'`) and set `audio.src: song`. Without a file, a soft generated tanpura drone plays. Music only starts when the guest presses **Enter Wedding Invitation**.

### RSVP
Set `rsvp.endpoint` to a URL that accepts a JSON POST, such as Formspree, Getform, a Google Apps Script web app or your own API. Each response sends `{ name, guests, attending, message, submittedAt }`. When no endpoint is set, responses are saved only in the guest's browser (demo mode). `rsvp.whatsapp` adds an optional "Also send on WhatsApp" link.

## Scene map

| Scene | Component | Technique |
|---|---|---|
| Intro | `IntroScreen` | Ken Burns, split-text reveal, zoom-and-flare threshold transition |
| I · A Sacred Place | `CinematicSection/TempleIntro` | Pinned push-through gopuram → crossfade to the pandal view |
| II · The Temple | `ImageReveal/ArchitectureStory` | Pinned horizontal reel, clip-path reveals, in-frame parallax (vertical stack on mobile) |
| Rituals | `ImageReveal/RitualStory` | Sticky image with crossfades, changing text |
| III · Announcement | `CinematicSection/Announcement` | Temple-arch clip-path opening, staged typography |
| IV · Couple | `CoupleSection` | Editorial layout, arch portrait reveals, offset parallax |
| Invitation | `InvitationCard` | Kasavu-bordered card that unfolds |
| V · The Day | `WeddingDetails` + `Countdown` | Live countdown, timeline that draws on scroll, Maps + Google Calendar |
| VI · Gallery | `Gallery` | Masonry, hover zoom, full-screen viewer (keyboard and swipe) |
| VII · RSVP | `RSVP` | Validated form, two-button response, confirmation |
| Finale | `Footer/Finale` | Pinned zoom-out, closing words, fade to black |

Animations are scoped with `gsap.context` and `gsap.matchMedia` (`src/hooks/useGsapScene.ts`), so every ScrollTrigger is cleaned up on unmount. Desktop (≥900 px), mobile and `prefers-reduced-motion` each get their own choreography. Fonts are self-hosted with Fontsource.

## Credits
The temple facade photograph carries the watermark of Vyshnav CVR Photography. Get the photographer's permission before you publish, or swap in your own photo.
