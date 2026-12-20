/**
 * Which seasonal hat the brand mark wears today. Ported from Duck Tax, whose
 * 3D duck and flat marks share the same calendar.
 *
 * A pure function of a `Date` rather than something that reads the clock
 * itself, so it can be tested and never causes a hydration mismatch.
 */

export type HatName = 'HatBunny' | 'HatBeach' | 'HatWitch' | 'HatElf' | 'HatSanta';

/** Month (1-12) to hat. Months not listed get a bare mark, most of the year on purpose. */
const BY_MONTH: Partial<Record<number, HatName>> = {
  4: 'HatBunny',
  6: 'HatBeach',
  7: 'HatBeach',
  8: 'HatBeach',
  10: 'HatWitch',
  11: 'HatElf',
  12: 'HatSanta',
};

/** The hat for `date`, or null for a bare mark. */
export function seasonalHat(date: Date): HatName | null {
  return BY_MONTH[date.getMonth() + 1] ?? null;
}
