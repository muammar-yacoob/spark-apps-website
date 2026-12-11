'use client';

import { Rocket } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { CloseButton } from '@/app/_components/ui/CloseButton';
import { positionLabel, type Vacancy } from '@/lib/data/team';
import styles from '../gaming.module.css';

const MIN_WORDS = 5;
const MAX_WORDS = 40;

/** The old form's fixed list, kept as-is. */
const LOCATIONS = [
  'London',
  'Manchester',
  'Birmingham',
  'Glasgow',
  'Edinburgh',
  'Liverpool',
  'Bristol',
  'Leeds',
  'Cardiff',
  'Belfast',
  'Outside UK',
];

function countWords(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function isUrl(value: string): boolean {
  return /^https?:\/\/\S+$/i.test(value.trim());
}

interface FormState {
  fullName: string;
  email: string;
  portfolio: string;
  cvUrl: string;
  location: string;
  message: string;
}

const EMPTY: FormState = {
  fullName: '',
  email: '',
  portfolio: '',
  cvUrl: '',
  location: '',
  message: '',
};

/**
 * The job application form, ported from the old site's `#application-modal`.
 *
 * Carried over: the 5-40 word counter that turns red outside the range, the
 * submit disabled until every field is good, and the vacancy's avatar bled
 * into the modal header.
 *
 * The CV is a link rather than an upload: Bottled sends this mail and has no
 * attachment field, so a file had nowhere to go. Dropped too is the "unsaved
 * changes" confirm on close -- the form keeps its contents while the page is
 * open, so closing it loses nothing.
 *
 * Built on native <dialog>, which brings Esc, the focus trap and the backdrop;
 * the open/close animation is the one in globals.css every modal here uses.
 */
export function ApplyModal({ vacancy, onClose }: { vacancy: Vacancy | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sending, setSending] = useState(false);
  const [honey, setHoney] = useState('');
  const [openedAt, setOpenedAt] = useState(() => Date.now());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (vacancy && !el.open) {
      setOpenedAt(Date.now());
      el.showModal();
      el.focus();
    } else if (!vacancy && el.open) {
      el.close();
    }
  }, [vacancy]);

  const words = countWords(form.message);
  const wordsOk = words >= MIN_WORDS && words <= MAX_WORDS;
  const complete =
    Boolean(form.fullName.trim()) &&
    Boolean(form.email.trim()) &&
    isUrl(form.portfolio) &&
    isUrl(form.cvUrl) &&
    Boolean(form.location) &&
    wordsOk;

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!vacancy || !complete || sending) return;

    setSending(true);
    try {
      const res = await fetch('/api/gaming/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vacancyId: vacancy.id, ...form, _hp: honey, _t: openedAt }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Failed to send your application.');

      toast.success("Application sent. We'll be in touch soon!");
      setForm(EMPTY);
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSending(false);
    }
  }

  const counterText = !wordsOk
    ? words < MIN_WORDS
      ? `${MIN_WORDS - words} more word${MIN_WORDS - words === 1 ? '' : 's'} needed`
      : `${words - MAX_WORDS} over the limit`
    : `${MAX_WORDS - words} words remaining (${words}/${MAX_WORDS})`;

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: backdrop dismissal only; the dialog closes on Escape and the close button is focusable.
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      data-app-modal
      aria-labelledby="apply-modal-title"
      tabIndex={-1}
      className="m-auto max-h-[88vh] w-[min(94vw,34rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#111214] p-0 text-gray-100 shadow-[0_24px_64px_rgba(0,0,0,0.6)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {vacancy && (
        <>
          {/* The vacancy's avatar bled off the top right, as the old modal
              header did with a background-image. */}
          <div
            className="relative border-b border-white/10 px-5 py-4"
            style={{
              backgroundImage: `url('${vacancy.avatar}')`,
              backgroundSize: 'auto 100%',
              backgroundPosition: 'top right',
              backgroundRepeat: 'no-repeat',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 id="apply-modal-title" className="font-semibold text-base text-white">
                  Apply for {vacancy.role}
                </h2>
                <p className="mt-0.5 text-[#9bf1ff] text-[12px]">{vacancy.vacancy.type}</p>
                <p className="mt-1 text-[12px] text-gray-400">
                  We&rsquo;d love to have you aboard!
                </p>
              </div>
              <CloseButton onClick={onClose} />
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4 p-5">
            {/* Bots fill what humans cannot see. */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="apply-name">
                <input
                  id="apply-name"
                  className={styles.field}
                  value={form.fullName}
                  onChange={(e) => set('fullName', e.target.value)}
                  placeholder="Your full name"
                  required
                />
              </Field>
              <Field label="Email address" htmlFor="apply-email">
                <input
                  id="apply-email"
                  type="email"
                  className={styles.field}
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Portfolio" htmlFor="apply-portfolio">
                <input
                  id="apply-portfolio"
                  type="url"
                  className={styles.field}
                  value={form.portfolio}
                  onChange={(e) => set('portfolio', e.target.value)}
                  placeholder="https://your-portfolio.com"
                  required
                />
              </Field>
              <Field label="Location" htmlFor="apply-location">
                <select
                  id="apply-location"
                  className={styles.field}
                  value={form.location}
                  onChange={(e) => set('location', e.target.value)}
                  required
                >
                  <option value="">Select location</option>
                  {LOCATIONS.map((place) => (
                    <option key={place} value={place}>
                      {place}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Link to your CV" htmlFor="apply-cv">
              <input
                id="apply-cv"
                type="url"
                className={styles.field}
                value={form.cvUrl}
                onChange={(e) => set('cvUrl', e.target.value)}
                placeholder="https://drive.google.com/... or a link to your PDF"
                required
              />
              <p className="mt-2 text-[11px] text-gray-500">
                Google Drive, Dropbox, Notion or anywhere we can open it. Make sure the link is
                readable without asking you for access.
              </p>
            </Field>

            <Field label="Why are you perfect for this role?" htmlFor="apply-message">
              <textarea
                id="apply-message"
                rows={3}
                className={styles.field}
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                placeholder="Tell us what makes you excited about this opportunity and why you'd be a great fit..."
                required
              />
              <p
                className="mt-2 text-right text-[12px]"
                style={{ color: wordsOk ? '#9bf1ff' : '#ff6b6b' }}
              >
                {counterText}
              </p>
            </Field>

            <button
              type="submit"
              disabled={!complete || sending}
              className={`${styles.applyButton} w-full`}
            >
              <Rocket className="h-4 w-4" />
              {sending ? 'Sending...' : 'Submit application'}
            </button>
            <p className="text-center text-[11px] text-gray-500">
              Applying for {positionLabel(vacancy)}
            </p>
          </form>
        </>
      )}
    </dialog>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block font-medium text-[12px] text-gray-300">
        {label}
      </label>
      {children}
    </div>
  );
}
