// @vitest-environment node
import { describe, expect, test } from 'vitest';
import { mascotMark } from '@/lib/mascot-mark';

/**
 * The seasonal mark must follow the season, not bake one hat in: December
 * wears the Santa hat and March does not, so the two renders differ, and the
 * asked size is honoured (the resize/composite order bug would break it).
 */
describe('mascotMark', () => {
  const dec = new Date('2026-12-14T00:00:00Z');
  const mar = new Date('2026-03-14T00:00:00Z');

  test('December is hatted, March is bare, and the two differ', async () => {
    const [hatted, bare] = await Promise.all([
      mascotMark('head', 128, dec),
      mascotMark('head', 128, mar),
    ]);
    expect(hatted.length).toBeGreaterThan(0);
    expect(bare.length).toBeGreaterThan(0);
    expect(hatted.equals(bare)).toBe(false);
  });

  test('renders at the asked size', async () => {
    const png = await mascotMark('head', 192, dec);
    // PNG IHDR carries width/height as big-endian u32 at bytes 16 and 20.
    expect(png.readUInt32BE(16)).toBe(192);
    expect(png.readUInt32BE(20)).toBe(192);
  });
});
