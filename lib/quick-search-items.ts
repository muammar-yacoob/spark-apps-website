/**
 * Registry for the Ctrl/Cmd+K quick-search palette.
 *
 * The page rows come from ROUTE_ITEMS, which lib/quick-search/generate.mjs
 * derives from the App Router tree, so a new page appears in the palette
 * without anyone editing a list. OVERRIDES layers on what the file tree cannot
 * know: that /privacy is called "Privacy Policy", that the legal pages belong
 * together, and the vocabulary people actually type.
 *
 * The Apps group stays derived from lib/data/apps.ts: those rows lead straight
 * out to wherever each app lives, so there is no file here to derive them from.
 */

import { appHomepage, hasPublicDestination, sparkApps } from '@/lib/data/apps';
import {
  mergeQuickSearchItems,
  type QuickSearchItem,
  type QuickSearchOverride,
  ROUTE_ITEMS,
} from '@/lib/quick-search';

/** Hand-written detail layered over the generated routes, keyed by href. */
const OVERRIDES: QuickSearchOverride[] = [
  {
    href: '/',
    keywords: ['landing', 'portfolio', 'overview', 'apps', 'start'],
  },
  {
    href: '/about',
    keywords: ['story', 'company', 'studio', 'mission', 'who we are'],
  },
  /*
   * Nobody searches for the page title here. They search for the method they
   * watched a video about, so the methods themselves are the keywords.
   */
  {
    href: '/makes-you-money',
    keywords: [
      'money',
      'make money',
      'passive income',
      'side hustle',
      'monetise',
      'get paid',
      'ai money',
      'faceless youtube',
      'cold outreach',
      'saas',
    ],
  },
  {
    href: '/contact',
    keywords: ['email', 'support', 'help', 'reach', 'message', 'feedback'],
  },
  /*
   * The games back-catalogue. Nobody types "gaming" looking for it; they type
   * the storefront or the engine, so those are the keywords that have to hit.
   */
  {
    href: '/gaming',
    title: 'Games & Game Dev Tools',
    keywords: ['games', 'unity', 'blender', 'asset store', 'itch', 'spark games', 'game dev', '3d'],
  },
  {
    href: '/gaming/team',
    title: 'Spark Games Team',
    keywords: ['team', 'people', 'crew', 'who works here', 'roster'],
  },
  {
    href: '/gaming/careers',
    title: 'Careers at Spark Games',
    keywords: ['jobs', 'hiring', 'vacancies', 'internship', 'apply', 'positions', 'work with us'],
  },
  {
    href: '/privacy',
    title: 'Privacy Policy',
    group: 'Legal',
    keywords: ['data', 'gdpr', 'cookies', 'policy'],
  },
  {
    href: '/terms',
    title: 'Terms of Service',
    group: 'Legal',
    keywords: ['legal', 'conditions', 'tos', 'agreement', 'license'],
  },
  /*
   * Apps ship their own store-required privacy page. The generator finds
   * them but titles each one "Privacy" under its own app group, which reads as
   * identical rows; named and gathered under Legal they stay tellable apart.
   */
  {
    href: '/apps/bumboo/privacy',
    id: 'privacy-bumboo',
    title: 'Bumboo Privacy Policy',
    group: 'Legal',
    keywords: ['bumboo', 'app privacy', 'gdpr', 'data', 'store listing'],
  },
  {
    href: '/apps/pitchplease/privacy',
    id: 'privacy-pitchplease',
    title: 'PitchPlease Privacy Policy',
    group: 'Legal',
    keywords: ['pitchplease', 'app privacy', 'gdpr', 'data', 'store listing'],
  },
  {
    href: '/apps/screenful/privacy',
    id: 'privacy-screenful',
    title: 'Screenful Privacy Policy',
    group: 'Legal',
    keywords: ['screenful', 'app privacy', 'gdpr', 'data', 'store listing'],
  },
  {
    href: '/apps/botornot/privacy',
    id: 'privacy-botornot',
    title: 'BotOrNot Privacy Policy',
    group: 'Legal',
    keywords: ['botornot', 'app privacy', 'gdpr', 'data', 'store listing'],
  },
  {
    href: '/apps/textpert/privacy',
    id: 'privacy-textpert',
    title: 'TextPert Privacy Policy',
    group: 'Legal',
    keywords: ['textpert', 'app privacy', 'gdpr', 'data', 'store listing'],
  },
];

const PAGES: QuickSearchItem[] = mergeQuickSearchItems(ROUTE_ITEMS, OVERRIDES);

/** Extra aliases per app id, for vocabulary the tags and tagline miss. */
const APP_ALIASES: Record<string, string[]> = {
  sparkstack: ['boilerplate', 'template', 'saas kit'],
  sparkmobile: ['expo', 'react native', 'ios', 'android'],
  sellular: ['seo', 'directory', 'visibility', 'marketing'],
  bottled: ['email', 'smtp', 'newsletter', 'mailbox'],
  vidlet: ['video', 'editing', 'youtube', 'shorts'],
  viralcat: ['social', 'posts', 'scheduler', 'twitter', 'automation'],
  quickpeek: ['demo', 'screen recording', 'voiceover', 'walkthrough'],
  botornot: ['ai detector', 'detection', 'human', 'content check'],
  screenful: ['screenshot', 'capture', 'full page'],
  textpert: ['autocorrect', 'spelling', 'grammar', 'typing'],
  'spark-ai': ['chatbot', 'chat widget', 'assistant', 'support bot'],
  'spark-stripe': ['payments', 'billing', 'checkout', 'stripe', 'subscriptions'],
  pitchplease: ['dark mode', 'theme', 'night'],
  klean: ['cleanup', 'cli', 'node_modules', 'disk space'],
  'still-applying': ['resume', 'cv', 'ats', 'job application'],
  flexcel: ['excel', 'spreadsheet', 'formulas', 'add-in'],
  fullhouse: ['game', 'timing', 'reflex'],
  piclet: ['images', 'convert', 'resize', 'compress'],
  ducktax: ['tax', 'accounts', 'hmrc', 'filing', 'micro-entity'],
  safesound: ['safety', 'alert', 'emergency', 'personal'],
};

/* Same filter as the landing grid. An app with no link at all (KLean: private
   repo, and the npm name belongs to somebody else) now has nowhere for a row
   to point, so it is not a search result either. */
const APPS: QuickSearchItem[] = sparkApps.filter(hasPublicDestination).map((app) => ({
  id: `app-${app.id}`,
  title: app.name,
  href: appHomepage(app),
  group: 'Apps',
  keywords: [...app.tags, ...app.tagline.split(/\s+/), ...(APP_ALIASES[app.id] ?? [])],
  hint: app.tagline,
}));

export const QUICK_SEARCH_ITEMS: QuickSearchItem[] = [...PAGES, ...APPS];
