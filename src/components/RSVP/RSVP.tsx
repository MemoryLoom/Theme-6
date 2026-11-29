import { AnimatePresence, motion } from 'framer-motion';
import { Check, Loader2, MessageCircle } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { parallax, revealOnScroll } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { LampMark } from '../ui/Ornament';
import { Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

type Attending = 'yes' | 'no';
type Status = 'idle' | 'sending' | 'done' | 'error';

interface Response {
  name: string;
  guests: number;
  attending: Attending;
  message: string;
  submittedAt: string;
}

async function submitRsvp(data: Response) {
  const { endpoint } = wedding.rsvp;
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`RSVP failed (${res.status})`);
    return;
  }
  // Demo mode — no backend configured: keep the response on this device only.
  await new Promise((r) => setTimeout(r, 900));
  try {
    const key = 'guruvayur-wedding-rsvp';
    const prev = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([...prev, data]));
  } catch {
    /* storage unavailable — confirmation still shown */
  }
}

/** RSVP form — name, party size, attendance and a note for the couple. */
export function RSVP() {
  const root = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [answer, setAnswer] = useState<Attending>('yes');
  const [error, setError] = useState('');

  useGsapScene(root, (mm, el) => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      parallax(el.querySelector('[data-bg]')!, el, 16);
    });
    revealOnScroll(el, el.querySelectorAll('[data-head] .split-word'), 'words', 'top 75%');
    revealOnScroll(el.querySelector('[data-form]')!, '[data-form] > *', 'fade', 'top 80%');
  });

  const send = async (attending: Attending, e?: FormEvent) => {
    e?.preventDefault();
    if (!name.trim()) {
      setError('Please tell us your name.');
      return;
    }
    setError('');
    setAnswer(attending);
    setStatus('sending');
    try {
      await submitRsvp({ name: name.trim(), guests: attending === 'yes' ? guests : 0, attending, message: message.trim(), submittedAt: new Date().toISOString() });
      setStatus('done');
    } catch {
      setStatus('error');
      setError('We could not send your response. Please try again in a moment.');
    }
  };

  const whatsappText = encodeURIComponent(
    `RSVP for ${wedding.bride.name} & ${wedding.groom.name}'s wedding — ${name}: ${answer === 'yes' ? `attending (${guests})` : 'unable to attend'}${message ? `. ${message}` : ''}`,
  );

  return (
    <section
      ref={root}
      id="rsvp"
      className="relative overflow-hidden bg-sindoor px-4 py-20 dk:py-40"
      aria-label="RSVP"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div data-bg className="absolute inset-[-10%_0]">
          <Picture
            photo={wedding.photos.rsvp}
            alt=""
            sizes="100vw"
            className="photo-cover opacity-30"
            style={{ filter: 'sepia(.35) saturate(.85) contrast(1.08)' }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-sindoor via-sindoor/75 to-sindoor" />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(227,199,143,.18), transparent 60%), radial-gradient(ellipse at 50% 120%, rgba(20,12,8,.65), transparent 60%)' }}
        />
      </div>

      <header className="relative z-10 mx-auto max-w-2xl text-center text-ivory">
        <p className="eyebrow text-brass-soft">Chapter VI · RSVP</p>
        <SplitText as="h2" data-head text="Will you join us?" className="display mt-6 text-[clamp(2.8rem,6vw,5.4rem)]" />
        <p className="mt-5 font-display text-lg italic text-kasavu/75">{wedding.rsvp.deadline}</p>
      </header>

      <div className="kasavu-border relative z-10 mx-auto mt-10 max-w-xl bg-kasavu px-5 py-14 text-ink shadow-[0_40px_80px_-30px_rgba(20,12,8,.55)] sm:mt-14 sm:px-12 sm:py-16">
        <AnimatePresence mode="wait">
          {status !== 'done' ? (
            <motion.form
              key="form"
              data-form
              onSubmit={(e) => send('yes', e)}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
              noValidate
            >
              <label className="block">
                <span className="eyebrow text-[0.6rem] text-laterite">Guest name</span>
                <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" required />
              </label>

              <div>
                <span className="eyebrow block text-[0.6rem] text-laterite">Number of guests</span>
                <div className="mt-3 grid grid-cols-6 gap-2" role="radiogroup" aria-label="Number of guests">
                  {Array.from({ length: wedding.rsvp.maxGuests }, (_, i) => i + 1).map((n) => {
                    const active = guests === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setGuests(n)}
                        className={`flex min-h-[44px] items-center justify-center border text-sm font-medium transition-all active:scale-95 ${
                          active
                            ? 'border-ink bg-ink text-kasavu shadow-sm'
                            : 'border-ink/25 bg-transparent text-ink/80 hover:border-ink/60'
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block">
                <span className="eyebrow text-[0.6rem] text-laterite">Message for the couple (optional)</span>
                <textarea className="field min-h-[96px] resize-none" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your blessings…" maxLength={500} />
              </label>

              {error && <p className="text-sm text-sindoor" role="alert">{error}</p>}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex min-h-[50px] flex-1 items-center justify-center gap-2 bg-ink px-6 py-4 text-[0.72rem] uppercase tracking-[0.26em] text-kasavu transition-all hover:bg-laterite active:scale-[0.98] disabled:opacity-60 sm:tracking-[0.3em]"
                >
                  {status === 'sending' && answer === 'yes' ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} strokeWidth={1.5} />}
                  Confirm Attendance
                </button>
                <button
                  type="button"
                  disabled={status === 'sending'}
                  onClick={() => send('no')}
                  className="flex min-h-[50px] flex-1 items-center justify-center gap-2 border border-ink/25 px-6 py-4 text-[0.72rem] uppercase tracking-[0.26em] text-ink/80 transition-all hover:border-ink hover:text-ink active:scale-[0.98] disabled:opacity-60 sm:tracking-[0.3em]"
                >
                  {status === 'sending' && answer === 'no' && <Loader2 size={14} className="animate-spin" />}
                  Unable to Attend
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="py-6 text-center"
              role="status"
            >
              <div className="flex justify-center text-brass">
                <LampMark size={26} />
              </div>
              <p className="display mt-6 text-4xl">{answer === 'yes' ? 'Thank you!' : 'You will be missed'}</p>
              <p className="mx-auto mt-4 max-w-sm font-light leading-relaxed text-ink/70">
                {answer === 'yes'
                  ? `We can't wait to celebrate with you, ${name.split(' ')[0]}. Your presence will make the day complete.`
                  : `Thank you for letting us know, ${name.split(' ')[0]}. We'll carry your blessings with us.`}
              </p>
              {wedding.rsvp.whatsapp && (
                <a className="mt-8 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.28em] text-laterite underline-offset-8 hover:underline" href={`https://wa.me/${wedding.rsvp.whatsapp}?text=${whatsappText}`} target="_blank" rel="noreferrer">
                  <MessageCircle size={14} strokeWidth={1.5} /> Also send on WhatsApp
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
