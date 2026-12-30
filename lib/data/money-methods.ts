import type { LucideIcon } from 'lucide-react';
import {
  BadgePoundSterling,
  Clapperboard,
  CreditCard,
  Mail,
  Megaphone,
  MonitorPlay,
  Presentation,
  Search,
  Share2,
} from 'lucide-react';
import { getApp, primaryLink, type SparkApp } from '@/lib/data/apps';

/**
 * One row of /makes-you-money: a piece of advice named the way the videos name
 * it, the step that breaks, and the one app that covers that step.
 *
 * The app is referenced by id from lib/data/apps.ts rather than copied, so its
 * name, icon and destination stay in one place and a moved homepage updates
 * here on its own.
 *
 * ============================================================================
 * COPY SLOT. Every string a visitor reads lives in this file: the nine rows
 * below and PAGE_COPY underneath them. Nothing is written into the page
 * component, so a copy pass is a text edit here and never a rebuild.
 *
 * Per row: `advice` is the quoted advice, `breaks` is the paragraph on what
 * breaks, `fix` is the line under the app, `tagline` is the card's one-liner.
 *
 * Rules that came with this copy and still apply to anything that replaces it:
 *   - No prices. Every list price is double the advertised one because of the
 *     listed SAVE50 coupon, so a written figure goes stale. There is no
 *     pricing component in this repo, so the answer here is: show none.
 *   - No claim about what any customer earned. There is no customer revenue
 *     data and an invented one would end the page.
 *   - No em dashes.
 *   - Sellular's own site says "100+ curated directories" against a table of
 *     35. This page says "thirty-odd" and "thirty" on purpose. Do not let a
 *     shared component or data file pull the inflated number in here.
 * ============================================================================
 */
export interface MoneyMethod {
  id: string;
  /** Which app in lib/data/apps.ts covers this step. */
  appId: string;
  icon: LucideIcon;
  /** The advice, quoted the way the videos give it. */
  advice: string;
  /** What breaks when you follow it. */
  breaks: string;
  /** What the app does about it. */
  fix: string;
  /** The card's one-liner. */
  tagline: string;
}

/**
 * Nine apps, in this order, on purpose.
 *
 * Eight of the catalogue's entries were cut from this page deliberately (Bot
 * or Not, Secret Xmas, Still Applying, TextPert, Spark Brain, SparkStack,
 * SparkMobile, the SparkPay source product). This list is hand-ordered rather
 * than derived from sparkApps, so do not "fix" it by mapping the full
 * catalogue: the cuts are the editorial decision.
 */
export const moneyMethods: MoneyMethod[] = [
  {
    id: 'faceless-youtube',
    appId: 'vidlet',
    icon: Clapperboard,
    advice: 'Start a faceless YouTube channel.',
    breaks:
      'The advice is one long video a week cut into shorts. You will cut maybe four before you stop, because the cutting is the whole job and it is boring.',
    fix: 'VidLet cuts the long video into shorts for you, so the channel survives past week three.',
    tagline: 'One long video, a month of shorts.',
  },
  {
    id: 'post-everywhere',
    appId: 'viralcat',
    icon: Share2,
    advice: 'Post every day on every platform.',
    breaks:
      'Posting to seven places by hand takes longer than making the thing. So you post to one, and one platform is not a business.',
    fix: 'Viral Cat posts it everywhere on a schedule, from one place.',
    tagline: 'Post once, land on every platform.',
  },
  {
    id: 'ai-video-ads',
    appId: 'spark-ads',
    icon: Megaphone,
    advice: 'Sell AI video ads to local businesses for a monthly retainer.',
    breaks:
      'The pitch works. Then they ask to see an ad, and you have nothing to show, so there is no retainer.',
    fix: 'SparkAds makes the ad they asked to see, before you have a client.',
    tagline: 'Show the ad before you have the client.',
  },
  {
    id: 'charge-monthly',
    appId: 'spark-stripe',
    icon: CreditCard,
    advice: 'Build an app and charge $29 a month.',
    breaks:
      'One video rates this 5 out of 5 for income potential, works the maths at 15 subscribers, and never once shows how the $29 arrives. That is because it is a week of plumbing: Stripe, plans, a pricing page, webhooks, failed cards, refunds.',
    fix: 'SparkPay is that week, already done. It is the only reason anything here has ever taken a payment.',
    tagline: 'Take the $29 a month you were going to charge.',
  },
  {
    id: 'record-a-demo',
    appId: 'quickpeek',
    icon: MonitorPlay,
    advice: 'Record a demo.',
    breaks:
      'Nobody buys what they cannot see, and your screen recording has a cursor wandering around for forty seconds.',
    fix: 'Quick Peek turns a raw screen recording into a demo someone will watch to the end.',
    tagline: 'A demo people watch to the end.',
  },
  {
    id: 'email-prospects',
    appId: 'bottled',
    icon: Mail,
    advice: 'Email prospects.',
    breaks:
      'You send a hundred and get nothing, because they bounced, or landed in spam, or were ten lines too long.',
    fix: 'Bottled sends them properly and tells you who actually read it, not who a spam scanner opened.',
    tagline: 'Emails that arrive, and proof somebody read them.',
  },
  {
    id: 'get-listed',
    appId: 'sellular',
    icon: Search,
    advice: 'Get listed and get reviewed.',
    breaks:
      'Thirty-odd directories, each with a form, each wanting different screenshots and a different blurb. You do two.',
    fix: 'Sellular does the listings and keeps track of which ones are live.',
    tagline: 'Listed in thirty directories without doing thirty forms.',
  },
  {
    /*
     * ⚠ FLAGGED, do not publish this row without a decision. The copy says
     * Pitch Please "writes the deck". lib/data/apps.ts describes Pitch Please
     * as a dark-mode Chrome extension: "One click and any page goes pitch
     * black. Dark mode for every website, with attitude." The name reads like
     * a pitch-deck product and is not one, so as written this row claims a
     * feature the app does not have. Either the row points at a different
     * product, or the copy changes, or the row comes out.
     */
    id: 'pitch-for-it',
    appId: 'pitchplease',
    icon: Presentation,
    advice: 'Pitch for it.',
    breaks:
      'Clients, retainers, investors: the money sits behind a deck you keep not making.',
    fix: 'Pitch Please writes the deck so the ask actually gets made.',
    tagline: 'The deck that makes the ask.',
  },
  {
    id: 'do-your-taxes',
    appId: 'ducktax',
    icon: BadgePoundSterling,
    advice: 'Then do your taxes.',
    breaks:
      'First year of real income, no idea what you owe, and an accountant quotes you more than you earned.',
    fix: 'DuckTax checks your company accounts and tells you what is wrong with them before the registrar does.',
    tagline: "Find what's wrong with your accounts before the registrar does.",
  },
];

/**
 * ============================================================================
 * COPY SLOT (page level). Replace the values, keep the keys.
 *
 * FIGURES: the numbers block below is the only place on this page where a
 * figure appears, and it sits at the foot of the page on purpose. Never move
 * it into the hero. If any figure is ever changed it must come from SparkPay
 * and must be a floor, not a result. Checked 30 Dec 2026: $144 collected to
 * date, 2 paying customers, $24 MRR, all of it Quick Peek, and no other app
 * on this page has ever had a paying customer.
 * ============================================================================
 */
export const PAGE_COPY = {
  /**
   * The promo bar above the header. Empty renders no bar, which is where this
   * starts: there is no pricing component in this repo to read a figure from,
   * and a hardcoded one goes stale against the listed SAVE50 coupon. Put text
   * here only once there is a source for it, and never a price.
   */
  promoBar: '',

  headline: "AI can build the app. It still can't make anyone pay you.",

  standfirst:
    'You watched the video, you built the thing, and nothing happened. That isn\u2019t your build. Every one of those videos teaches you to make something and get traffic to it, and then stops at the bit where money is supposed to come out. Nine small apps, one per gap.',

  /** Pull quote under the standfirst, with its attribution. */
  quote:
    'AI can build the app, create the store and find the products, but unfortunately it still hasn\u2019t figured out how to make customers actually pay for them!',
  quoteAttribution: 'Top comment on a video with 1.6 million views, 141 likes',
  quoteFollowUp:
    'And a creator who gave five AI agents $100 and published the result: 2,615 impressions, 118 clicks, $29.87 of ads, zero sales. Their own conclusion on screen was "test the page before you buy the traffic". Nothing was wrong with the product. The money part was never built.',

  /** The numbers block, above the final call to action. Bottom of page only. */
  numbersHeading: 'What this has actually made.',
  numbers: [
    'These apps take payments. I should tell you what mine have taken. Across all of them, since the start: $144. Two paying customers. $24 a month right now, all of it from one app, Quick Peek. The other eight on this page have never had a paying customer. That figure is a floor, pulled from my own Stripe history today, and 21 of my customer rows are unverified so it may be a few pounds higher.',
    'I\u2019m not showing you that to be humble. I\u2019m showing you because every page like this one quotes a number you cannot check, and you already know that. Mine is small, it is real, and the plumbing that collected it is the thing being sold.',
  ],

  /** One ask. */
  closing:
    'Pick the one you\u2019re stuck on. Nine apps, each free to try. If you\u2019ve built the thing already, start with SparkPay, because that\u2019s the gap.',
  ctaLabel: 'Browse the nine',
} as const;

/** A method row joined to its catalogue entry, ready to render. */
export interface ResolvedMoneyMethod extends MoneyMethod {
  app: SparkApp;
  href: string;
}

/**
 * Joins each row to lib/data/apps.ts and drops any row whose app is missing or
 * has nowhere to link. A row with a dead destination is worse than no row, and
 * skipping it keeps a retired app from pointing the page at a 404.
 */
export function resolvedMoneyMethods(): ResolvedMoneyMethod[] {
  const resolved: ResolvedMoneyMethod[] = [];
  for (const entry of moneyMethods) {
    const app = getApp(entry.appId);
    if (!app) continue;
    const href = primaryLink(app)?.url;
    if (!href) continue;
    resolved.push({ ...entry, app, href });
  }
  return resolved;
}
