import { afterEach, describe, expect, it, vi } from 'vitest';
import { appLinks, forApp } from './hand-to-agent';

afterEach(() => vi.unstubAllEnvs());

const read = (link: string) => new URL(link);

describe('appLinks', () => {
  it('opens each app in the studio’s folder with the whole request typed in', () => {
    vi.stubEnv('NEXT_PUBLIC_STUDIO_DIR', '/Users/ana/my studio & co');
    const request = 'Make a video: 50% off & more?\nSay “hola” #1';
    const [claude, codex, terminal] = appLinks(request).map(({ link }) => read(link));
    expect(claude?.searchParams.get('q')).toBe(request);
    expect(claude?.searchParams.get('folder')).toBe('/Users/ana/my studio & co');
    expect(codex?.href).toMatch(/^codex:\/\/new\?/);
    expect(codex?.searchParams.get('prompt')).toBe(request);
    expect(codex?.searchParams.get('path')).toBe('/Users/ana/my studio & co');
    expect(terminal?.searchParams.get('cwd')).toBe('/Users/ana/my studio & co');
  });

  it('leaves out an app whose link would cut the request', () => {
    expect(appLinks('a'.repeat(6000)).map(({ app }) => app)).toEqual(['claude', 'codex']);
    expect(appLinks('a'.repeat(14_000))).toEqual([]);
  });
});

it('names the app the request goes to', () => {
  expect(forApp('Claude writes the storyboard.', 'codex')).toBe('Codex writes the storyboard.');
  expect(forApp('Claude writes the storyboard.', 'terminal')).toBe('Claude writes the storyboard.');
});
