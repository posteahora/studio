/**
 * Where to go after signing in: only a path on this site, so a crafted link cannot lead elsewhere.
 * Control characters are refused too: a browser drops tabs and line breaks from an address before it reads it.
 */
export const safeNext = (next: string | null): string => (next && /^\/(?![/\\])[^\\\u0000-\u001f\u007f]*$/.test(next) ? next : '/');
