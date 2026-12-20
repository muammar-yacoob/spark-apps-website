/**
 * The Spark Apps mark, wearing today's hat. Ported from Duck Tax.
 *
 * Composites the hat `seasonalHat` picks onto the bare master at request time,
 * so the favicon, PWA icons and the in-app logo change themselves on the first
 * of the month instead of someone swapping static PNGs each season.
 *
 * sharp: already a dependency (OG cards), reads the master PNG natively, and
 * negative composite offsets clip rather than error.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import type { HatName } from './season';
import { seasonalHat } from './season';

export type MarkVariant = 'head';

/** The bare master, read once. Traced into the route by next.config.ts. */
const BASE: Record<MarkVariant, string> = {
  head: join(process.cwd(), 'public', 'favicon.png'),
};
const baseCache = new Map<MarkVariant, Buffer>();
const baseBuf = (v: MarkVariant) => {
  const hit = baseCache.get(v);
  if (hit) return hit;
  const buf = readFileSync(BASE[v]);
  baseCache.set(v, buf);
  return buf;
};

/**
 * Where the hat sits on the 512px master: width, and the top-left it
 * composites at. Tuned by eye so the brim rests on the spark's top point.
 * Composited at 512 then downscaled, so the band stays crisp at favicon size.
 */
const PLACE: Record<MarkVariant, { w: number; left: number; top: number }> = {
  head: { w: 180, left: 169, top: -20 },
};

/**
 * The hat art, keyed by the name `seasonalHat` returns. Only the Santa hat is
 * drawn so far; the other months fall through to a bare mark until their art
 * is added here.
 */
const HAT_SVG: Partial<Record<HatName, string>> = {
  HatSanta: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">
  <defs>
    <linearGradient id="r" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0" stop-color="#e83b3b"/><stop offset="1" stop-color="#b01818"/>
    </linearGradient>
    <radialGradient id="p" cx="0.4" cy="0.35" r="0.8">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e6ea"/>
    </radialGradient>
  </defs>
  <path d="M 40 198 C 24 150 44 74 128 70 C 196 67 244 96 260 140
           C 268 160 260 178 240 178 C 250 186 250 194 244 200
           C 176 184 104 184 40 198 Z" fill="url(#r)"/>
  <rect x="22" y="176" width="246" height="54" rx="27" fill="#ffffff"/>
  <rect x="22" y="176" width="246" height="54" rx="27" fill="none" stroke="#dfe3e8" stroke-width="2"/>
  <circle cx="246" cy="166" r="27" fill="url(#p)"/>
</svg>`,
};

const out = new Map<string, Buffer>();

/** The mark for `variant` at `size`px, hatted for `date`'s season. */
export async function mascotMark(
  variant: MarkVariant,
  size: number,
  date = new Date()
): Promise<Buffer> {
  const hat = seasonalHat(date);
  const svg = hat ? HAT_SVG[hat] : undefined;
  const key = `${variant}:${size}:${svg ? hat : 'bare'}`;
  const cached = out.get(key);
  if (cached) return cached;

  // Composite at the master's native size, then resize in a second pass: sharp
  // applies resize before composite within one pipeline.
  let full = baseBuf(variant);
  if (svg) {
    const p = PLACE[variant];
    const hatPng = await sharp(Buffer.from(svg))
      .resize(p.w, Math.round((p.w * 240) / 300))
      .png()
      .toBuffer();
    full = await sharp(full)
      .composite([{ input: hatPng, left: p.left, top: p.top }])
      .png()
      .toBuffer();
  }
  const buf = await sharp(full).resize(size, size).png().toBuffer();
  out.set(key, buf);
  return buf;
}
