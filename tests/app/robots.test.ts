import { describe, expect, it } from 'vitest';
import robots from '../../app/robots';

/**
 * Import smoke test.
 *
 * Deliberately thin: it asserts only that the module loads. That is worth a
 * file because these modules read `process.env` and build clients at import
 * time, so the failure it catches is a deploy where importing the module throws
 * before any handler runs — which surfaces as a blank 500 with no stack.
 *
 * The second test is not thin. A crawler obeys only the single most specific
 * group matching its token and inherits nothing from `*` (RFC 9309), so a named
 * AI group carrying `Allow: /` and no disallow list invites that agent into
 * exactly the paths the `*` group is refusing — which is what this repo shipped
 * until the exclusions were hoisted into one shared const.
 */
describe('robots', () => {
  it('imports without throwing', async () => {
    await expect(import('../../app/robots')).resolves.toBeDefined();
  });

  it('repeats the same disallow list in every allowing group', () => {
    const rules = robots().rules;
    const groups = (Array.isArray(rules) ? rules : [rules]).filter((rule) => rule?.allow);
    expect(groups.length).toBeGreaterThan(1);
    const expected = groups[0]?.disallow;
    expect(expected).toContain('/api/');
    expect(expected).toContain('/dashboard/');
    for (const group of groups) {
      expect(group.disallow, String(group.userAgent)).toEqual(expected);
    }
  });
});
