import type { MetadataRoute } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#030712',
    theme_color: '#030712',
    orientation: 'portrait',
    icons: [
      // The seasonal route, so the installed-app icon wears the same hat as the
      // tab. See lib/mascot-mark.ts.
      {
        src: '/api/mark/head?s=48',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/api/mark/head?s=512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      // Transparent, like the rest of the set. The artwork sits inside the
      // central 80% so no launcher shape can clip it; the launcher fills the
      // transparency with its own plate colour rather than one we ship.
      {
        src: '/icon-maskable.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
