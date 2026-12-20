import type { NextRequest } from 'next/server';
import { type MarkVariant, mascotMark } from '@/lib/mascot-mark';

/** sharp is native, so this cannot run on the edge. */
export const runtime = 'nodejs';
/** Rebuilt at most daily; the only input that moves is the month. */
export const revalidate = 86400;

const SIZES: Record<MarkVariant, number> = { head: 512 };

/**
 * The seasonal brand mark as a PNG: `/api/mark/head`, with `?s=` for a smaller
 * square. The favicon, PWA icons and in-app logos point here, so the hat
 * follows the calendar in one place. See lib/mascot-mark.ts.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  if (variant !== 'head') {
    return new Response('not found', { status: 404 });
  }
  const asked = Number(new URL(req.url).searchParams.get('s'));
  const size = Number.isInteger(asked) && asked >= 16 && asked <= 512 ? asked : SIZES[variant];

  const png = await mascotMark(variant, size);
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      // A day in the browser; a day at the edge, served stale while it refreshes.
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
