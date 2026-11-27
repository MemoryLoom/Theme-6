/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — edit everything about the invitation here.
 *  Names, dates, venue, schedule, photographs, music and RSVP backend.
 *  Values marked PLACEHOLDER are sample content to replace.
 * ─────────────────────────────────────────────────────────────
 */
import { photo, type Photo } from './photos';

export interface Person {
  name: string;
  fullName: string;
  role: 'Bride' | 'Groom';
  intro: string;
  parents: string;
  family: string;
  photo: Photo | null; // null → clearly labelled placeholder is shown
}

export interface ScheduleItem {
  time: string;
  title: string;
  detail: string;
}

export const wedding = {
  // PLACEHOLDER names
  bride: {
    name: 'Meera',
    fullName: 'Meera Nair',
    role: 'Bride',
    intro:
      'A classical dancer at heart and an architect by profession, Meera finds poetry in temple corridors and the quiet light of brass lamps.',
    parents: 'D/o Smt. Lakshmi & Sri. Gopinathan Nair',
    family: 'Thekkedath House, Thrissur',
    photo: null,
  } as Person,
  groom: {
    name: 'Arjun',
    fullName: 'Arjun Menon',
    role: 'Groom',
    intro:
      'An engineer who still wakes for the early darshan whenever he is home. Arjun believes the best journeys begin at Guruvayur.',
    parents: 'S/o Smt. Radha & Sri. Unnikrishnan Menon',
    family: 'Kizhakkemadom, Palakkad',
    photo: null,
  } as Person,

  /** ISO date-time with timezone — drives the countdown. */
  dateISO: '2027-01-24T10:15:00+05:30',
  dateDisplay: 'Sunday, 24 January 2027',
  dateShort: '24 · 01 · 2027',
  muhurtham: '10:15 AM – 10:45 AM',
  malayalamDate: 'മകരം 10, 1202', // PLACEHOLDER — Kollavarsham date

  venue: {
    name: 'Sri Krishna Temple, Guruvayur',
    detail: 'Kalyana Mandapam, East Nada',
    address: 'East Nada, Guruvayur, Thrissur District, Kerala 680101',
    mapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Guruvayur+Sri+Krishna+Temple',
    reception: {
      name: 'Reception · Sreevalsam Auditorium', // PLACEHOLDER
      address: 'Inner Ring Road, Guruvayur, Kerala 680101',
      time: '12:00 PM onwards',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Guruvayur+auditorium',
    },
  },

  schedule: [
    { time: '08:30 AM', title: 'Arrival & Darshan', detail: 'Families gather at the East Nada for the morning darshan.' },
    { time: '10:15 AM', title: 'Muhurtham', detail: 'Thalikettu at the Kalyana Mandapam before Guruvayurappan.' },
    { time: '11:00 AM', title: 'Blessings', detail: 'Elders bless the couple; photographs with family.' },
    { time: '12:00 PM', title: 'Wedding Sadya', detail: 'Traditional feast served on banana leaf at the reception hall.' },
  ] as ScheduleItem[],

  invitationText:
    'With immense joy and the blessings of our families, we cordially invite you to celebrate the beginning of our beautiful journey together.',

  /** Background music. Set `src` to an imported file (e.g. `import song from '../assets/audio/song.mp3'`).
   *  When `src` is null, a soft generated tanpura drone is used instead. */
  audio: {
    enabled: true,
    src: null as string | null,
    volume: 0.45,
  },

  /** RSVP backend. Leave `endpoint` empty to keep responses on the guest's device only (demo mode).
   *  Works with Formspree, Google Apps Script web apps, Getform, or your own API (receives JSON POST). */
  rsvp: {
    endpoint: '',
    deadline: 'Kindly respond by 10 January 2027',
    maxGuests: 6,
    whatsapp: '', // optional, e.g. '919876543210' — shows a "Send on WhatsApp" link after submitting
  },

  /** Photographs used by each scene — swap freely. */
  photos: {
    intro: photo('hero-sunset'),
    gate: photo('gopuram-gate'),
    approach: photo('temple-approach'),
    architecture: [
      { img: photo('facade-detail'), title: 'Carved in Devotion', caption: 'Granite pillars and murals that have watched centuries of vows.' },
      { img: photo('deepastambham'), title: 'The Lamp Tower', caption: 'The deepastambham — a thousand wicks lit for every blessing.' },
      { img: photo('courtyard-rain'), title: 'Monsoon Stillness', caption: 'Rain on laterite, the courtyard holding its breath.' },
    ],
    announcement: photo('mandapam'),
    details: photo('courtyard-rain'),
    finale: photo('hero-sunset'),
  },

  gallery: [
    { img: photo('mandapam'), label: 'The Kalyana Mandapam', kind: 'Decor' },
    { img: null, label: 'Couple portrait', kind: 'Couple' },
    { img: photo('gopuram-gate'), label: 'East Nada gopuram', kind: 'Temple' },
    { img: photo('facade-detail'), label: 'Temple facade', kind: 'Temple' },
    { img: null, label: 'Bride portrait', kind: 'Bride' },
    { img: photo('courtyard-rain'), label: 'Courtyard in the rain', kind: 'Temple' },
    { img: null, label: 'Groom portrait', kind: 'Groom' },
    { img: photo('deepastambham'), label: 'Deepastambham', kind: 'Temple' },
    { img: null, label: 'Family photograph', kind: 'Family' },
  ] as { img: Photo | null; label: string; kind: string }[],

  credits: 'Temple facade photograph © Vyshnav CVR Photography',
};

export type Wedding = typeof wedding;
