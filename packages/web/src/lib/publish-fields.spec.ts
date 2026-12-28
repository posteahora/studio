import { describe, expect, it } from 'vitest';
import { momentOf, tomorrowEvening, tooLong } from './publish-fields';

describe('the text', () => {
  it('counts letters as people do, not halves of an emoji', () => {
    expect(tooLong('🎬🎬🎬', { longest: 3 })).toBe(0);
    expect(tooLong('hola🎬', { longest: 3 })).toBe(2);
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
