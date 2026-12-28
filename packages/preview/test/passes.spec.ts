import { describe, expect, it } from 'vitest';
import { makePasses } from '../src/passes';

describe('passes', () => {
  it('gives the same thing the same pass, so a page that asks over and over pushes nobody else’s out', () => {
    let now = 0;
    const { themes } = makePasses(() => now);
    const first = themes.issue({ userId: 'a', slug: 'mine' });
    const other = themes.issue({ userId: 'b', slug: 'mine' });
    expect(other).not.toBe(first);
    for (let i = 0; i < 6000; i++) themes.issue({ userId: 'a', slug: 'mine' });
    expect(themes.read(other)).toEqual({ userId: 'b', slug: 'mine' });
    // Asked for again half way, it lasts from then on; one nobody asks for ends after an hour.
    now = 1800_000;
    expect(themes.issue({ userId: 'a', slug: 'mine' })).toBe(first);
    now = 3700_000;
    expect(themes.read(first)).toEqual({ userId: 'a', slug: 'mine' });
    expect(themes.read(other)).toBeNull();
  });
});
