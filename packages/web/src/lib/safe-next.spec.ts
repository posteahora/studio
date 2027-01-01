import { describe, expect, it } from 'vitest';
import { safeNext } from './safe-next';

describe('where a sign-in leads', () => {
  it('follows a path on this site', () => {
    for (const next of ['/', '/projects/video?tab=notes#n1', '/oauth/consent?id=a%09b']) expect(safeNext(next)).toBe(next);
  });
  it('stays on this site whatever a link asks for', () => {
    for (const next of ['//evil.example', '/\\evil.example', '/\t/evil.example', '/\n/evil.example', '/\r\\evil.example', 'https://evil.example', 'javascript:alert(1)', '', null]) {
      expect(new URL(safeNext(next), 'https://studio.example/login').origin).toBe('https://studio.example');
      expect(safeNext(next)).toBe('/');
    }
  });
});
