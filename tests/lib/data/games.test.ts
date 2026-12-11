import { describe, expect, it } from 'vitest';
import {
  allGameProducts,
  gameCategories,
  gameLinkLabels,
  gameProductHref,
  getGameProduct,
  isAnimated,
} from '../../../lib/data/games';

describe('games catalogue', () => {
  it('has a unique id per product', () => {
    const ids = allGameProducts().map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the two categories the old site had, in order', () => {
    expect(gameCategories.map((c) => c.id)).toEqual(['games', 'dev-tools']);
  });

  it('sends every product somewhere real', () => {
    // Nothing in this catalogue is hosted here, so a product with no link
    // would render a card that goes nowhere.
    for (const product of allGameProducts()) {
      const href = gameProductHref(product);
      expect(href, product.id).toMatch(/^https?:\/\//);
      expect(product.links.length, product.id).toBeGreaterThan(0);
    }
  });

  it('labels every link type it uses', () => {
    for (const product of allGameProducts()) {
      for (const link of product.links) {
        expect(gameLinkLabels[link.type], `${product.id}/${link.type}`).toBeTruthy();
      }
    }
  });

  it('points every image at the gaming asset folder', () => {
    for (const product of allGameProducts()) {
      expect(product.image, product.id).toMatch(/^\/imgs\/gaming\//);
    }
  });

  it('flags GIF artwork so the optimiser does not flatten it', () => {
    expect(isAnimated('/imgs/gaming/multiplay.gif')).toBe(true);
    expect(isAnimated('/imgs/gaming/space-trace.jpg')).toBe(false);
    // The animated ones are the whole reason the flag exists.
    expect(isAnimated(getGameProduct('poseidon')?.image ?? '')).toBe(true);
  });

  it('resolves every id back to its product', () => {
    for (const product of allGameProducts()) {
      expect(getGameProduct(product.id)?.name).toBe(product.name);
    }
    expect(getGameProduct('nope')).toBeUndefined();
  });
});
