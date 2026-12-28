import { describe, expect, it } from 'vitest';
import { momentOf, shortened, tomorrowEvening, tooLong } from './publish-fields';

describe('the text', () => {
  const over = (platform: string, longest: number, text: string) => tooLong(text, { platform, longest });
  it('is counted as each network counts it', () => {
    expect(over('tiktok', 0, 'hola🎬')).toBe(6);
    expect(over('bluesky', 0, 'hola👩‍🍳')).toBe(5);
    expect(over('threads', 0, 'año🎬')).toBe(7);
    expect(over('twitter', 0, 'año👩‍🍳日')).toBe(7);
    expect(over('twitter', 0, 'e\u0301')).toBe(1);
    expect(over('twitter', 0, 'mira https://posteahora.com/una/direccion/muy/larga ya')).toBe(5 + 23 + 3);
    expect(over('twitter', 0, 'mira posteahora.com')).toBe(5 + 23);
    expect(over('twitter', 0, 'etc.pero v2.5')).toBe(13);
  });
  it('is cut to what fits, never through an emoji', () => {
    expect(shortened('hola🎬🎬', { platform: 'tiktok', longest: 7 })).toBe('hola🎬');
    expect(shortened('hola', { platform: 'tiktok', longest: 7 })).toBe('hola');
  });
});

describe('the day', () => {
  it('takes only a real day and time', () => {
    expect(momentOf('', '18:30')).toBeNull();
    expect(momentOf('2027-13-01', '18:30')).toBeNull();
    expect(momentOf('2027-01-04', '18:30')?.getHours()).toBe(18);
  });
  it('offers tomorrow, over the end of a year too', () => {
    expect(tomorrowEvening(new Date(2026, 11, 31, 23, 50))).toEqual({ day: '2027-01-01', time: '18:30' });
  });
});
