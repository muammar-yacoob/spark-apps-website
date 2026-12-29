import { describe, expect, it } from 'vitest';
import {
  appHomepage,
  externalHomepage,
  getApp,
  hasPublicDestination,
  isChromeExtension,
  isOpenSource,
  type SparkApp,
  sparkApps,
} from '../../../lib/data/apps';

describe('app catalogue', () => {
  it('has a unique id per app', () => {
    const ids = sparkApps.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('sends every listed app somewhere real, and never to a page of ours', () => {
    // There are no /apps/<id> detail pages any more, so a homepage is a link
    // the catalogue actually holds. Anything on the landing grid must have one.
    for (const app of sparkApps) {
      const home = appHomepage(app);
      if (hasPublicDestination(app)) {
        expect(home, app.id).not.toBe('');
        expect(
          app.links.some((l) => l.url === home),
          app.id
        ).toBe(true);
      }
      expect(home, app.id).not.toMatch(/^\/apps\/[^/]+$/);
    }
  });

  it('gives an app with no links at all no homepage, rather than a dead one', () => {
    const klean = getApp('klean');
    if (!klean) throw new Error('klean missing from the catalogue');
    expect(klean.links).toEqual([]);
    expect(appHomepage(klean)).toBe('');
    expect(hasPublicDestination(klean)).toBe(false);
  });

  it('ignores relative privacy links when looking for the app’s own site', () => {
    const screenful = getApp('screenful');
    if (!screenful) throw new Error('screenful missing from the catalogue');
    expect(screenful.links.some((l) => l.url.startsWith('/'))).toBe(true);
    expect(externalHomepage(screenful)).toBeUndefined();
    // No domain of its own, so the store listing is where it lives.
    expect(appHomepage(screenful)).toMatch(/^https:\/\/chromewebstore\.google\.com\//);
  });

  it('falls back to an on-site privacy page only when there is nothing else', () => {
    const privacyOnly: SparkApp = {
      id: 'unlisted',
      name: 'Unlisted',
      tagline: '',
      description: '',
      icon: '',
      tags: [],
      links: [{ label: 'Privacy', url: '/apps/unlisted/privacy', type: 'website' }],
    };
    expect(appHomepage(privacyOnly)).toBe('/apps/unlisted/privacy');
    expect(hasPublicDestination(privacyOnly)).toBe(true);
  });

  it('keeps bare deployment URLs off the homepage slot', () => {
    for (const app of sparkApps) {
      expect(externalHomepage(app)?.url ?? '').not.toMatch(/\.vercel\.app/);
    }
  });

  it('counts any publishable link as a destination', () => {
    // A bare *.vercel.app or no links at all is not one; those cards are
    // hidden from the landing grid.
    const expected: Record<string, boolean> = {
      vidlet: true, // own domain
      textpert: true, // store listing only
      quickpeek: true, // npm only
      'clipboard-image-terminal': true, // npm + public repo
      minutely: true, // store listing + a privacy page on this site
      'chat-faker': false, // bare *.vercel.app
      flexcel: false, // bare *.vercel.app
      klean: false, // no links at all
    };
    for (const [id, destination] of Object.entries(expected)) {
      const app = getApp(id);
      if (!app) throw new Error(`${id} missing from the catalogue`);
      expect(hasPublicDestination(app)).toBe(destination);
    }
  });

  it('calls an app open source only when its repo is public', () => {
    // npm is a distribution channel, not a licence: QuickPeek publishes a
    // tarball from a private repo, so it is not open source.
    const expected: Record<string, boolean> = {
      quickpeek: false, // npm only, repo is private
      vidlet: false, // own domain + npm, repo is private
      'clipboard-image-terminal': true, // public repo
      'gmail-manager-mcp': true, // public repo
    };
    for (const [id, open] of Object.entries(expected)) {
      const app = getApp(id);
      if (!app) throw new Error(`${id} missing from the catalogue`);
      expect(isOpenSource(app)).toBe(open);
    }
  });

  it('groups an extension by its tag', () => {
    const extensions = sparkApps.filter(isChromeExtension).map((a) => a.id);
    expect(extensions).toContain('minutely');
    expect(extensions).toContain('screenful');
    expect(extensions).not.toContain('still-applying'); // bundles one, is not one
    for (const id of extensions) {
      expect(getApp(id)?.tags).toContain('Chrome Extension');
    }
  });

  it('links every extension to its Chrome Web Store listing', () => {
    // An extension with no listing cannot be installed, so it does not belong
    // on the site. Calendify was dropped for this once its listing went away.
    for (const app of sparkApps.filter(isChromeExtension)) {
      expect(app.links.find((l) => l.type === 'chrome')?.url ?? '', app.id).toMatch(
        /^https:\/\/chromewebstore\.google\.com\/detail\/(?:[\w-]+\/)?[a-p]{32}$/
      );
    }
  });

  it('resolves every id back to its app', () => {
    for (const app of sparkApps) {
      expect(getApp(app.id)?.name).toBe(app.name);
    }
    expect(getApp('nope')).toBeUndefined();
  });
});
