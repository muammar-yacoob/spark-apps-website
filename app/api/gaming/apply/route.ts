/**
 * Job applications from /gaming/team and /gaming/careers.
 *
 * Replaces the old site's `api/send-email.js`, which took the whole payload on
 * trust and let the browser decide the limits. The 5-40 word rule the old
 * client-side JS enforced is enforced here too, because a form that validates
 * only in the browser does not validate.
 *
 * The CV is a link, not an upload. Bottled sends this mail and Bottled has no
 * attachment field, so a file would have had nowhere to go; a URL arrives
 * intact, needs no 3MB ceiling and keeps a multi-megabyte base64 blob out of
 * the request body. Same sender as the contact form.
 */

import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { openVacancies, positionLabel } from '@/lib/data/team';

const MIN_WORDS = 5;
const MAX_WORDS = 40;

const RATE_LIMIT = { maxRequests: 3, windowMs: 60 * 60 * 1000 };

/** Per-lambda, so it thins floods rather than stopping a determined one. */
const attempts = new Map<string, { count: number; resetAt: number }>();

function withinRate(key: string): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || now > entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
    return true;
  }
  if (entry.count >= RATE_LIMIT.maxRequests) return false;
  entry.count++;
  return true;
}

function countWords(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

interface ApplicationBody {
  vacancyId?: string;
  fullName?: string;
  email?: string;
  portfolio?: string;
  cvUrl?: string;
  location?: string;
  message?: string;
  /** Honeypot and load timestamp, same bot defences as the contact form. */
  _hp?: string;
  _t?: number;
}

export async function POST(req: Request) {
  const hdrs = await headers();
  const ip = hdrs.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!withinRate(`apply:${ip}`)) {
    return NextResponse.json(
      { error: 'Too many applications from here. Try again later.' },
      { status: 429 }
    );
  }

  let body: ApplicationBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // A filled hidden field or a sub-2s submission is a bot. Answer 200 so it
  // learns nothing, and send nothing.
  if (body._hp) return NextResponse.json({ success: true });
  if (body._t && Date.now() - body._t < 2000) return NextResponse.json({ success: true });

  const vacancy = openVacancies().find((v) => v.id === body.vacancyId);
  if (!vacancy) {
    return NextResponse.json({ error: 'That position is no longer open.' }, { status: 404 });
  }

  const fullName = body.fullName?.trim();
  const email = body.email?.trim();
  const portfolio = body.portfolio?.trim();
  const cvUrl = body.cvUrl?.trim();
  const location = body.location?.trim();
  const message = body.message?.trim();

  if (!fullName || !email || !portfolio || !cvUrl || !location || !message) {
    return NextResponse.json({ error: 'Every field is required.' }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'That email address is not valid.' }, { status: 400 });
  }

  for (const [label, url] of [
    ['portfolio', portfolio],
    ['CV', cvUrl],
  ] as const) {
    if (!/^https?:\/\/\S+$/i.test(url)) {
      return NextResponse.json(
        { error: `The ${label} link must start with http:// or https://` },
        { status: 400 }
      );
    }
  }

  const words = countWords(message);
  if (words < MIN_WORDS || words > MAX_WORDS) {
    return NextResponse.json(
      { error: `Tell us in ${MIN_WORDS}-${MAX_WORDS} words (you wrote ${words}).` },
      { status: 400 }
    );
  }

  const position = positionLabel(vacancy);
  const text = [
    `Position: ${position}`,
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Portfolio: ${portfolio}`,
    `CV: ${cvUrl}`,
    `Location: ${location}`,
    '',
    'Why they are a fit:',
    message,
  ].join('\n');

  const apiKey = process.env.BOTTLED_EMAIL_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CAREERS_TO_EMAIL || fromEmail;

  if (!apiKey || !fromEmail || !toEmail) {
    console.log('[gaming-apply] No email config; application logged only:', { position, email });
    return NextResponse.json({ success: true });
  }

  try {
    const res = await fetch('https://bottled.email/api/v1/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject: `Job application: ${position}`,
        text,
      }),
    });
    if (!res.ok) throw new Error(`Bottled error ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error('[gaming-apply] Send failed:', err);
    return NextResponse.json({ error: 'Failed to send your application.' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
