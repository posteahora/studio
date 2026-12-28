// How long a text is for a network. Each counts in its own way, and a text over the limit is refused only when it is
// already being published. Sources, read on 2026-12-28:
// - PosteAhora, which sends the posts: https://posteahora.com/docs/platform/networks
// - TikTok, "2200 in UTF-16 runes": https://developers.tiktok.com/doc/content-posting-api-reference-direct-post
// - Threads, an emoji counts as its UTF-8 bytes: https://developers.facebook.com/docs/threads/posts/
// - X: https://docs.x.com/fundamentals/counting-characters and twitter-text's config/v3.json
// - Bluesky counts graphemes: what a person sees as one letter.

const isEmoji = (letter: string) => /\p{Emoji_Presentation}|\ufe0f|\u20e3/u.test(letter);
const lettersOf = (text: string) => Array.from(new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(text), ({ segment }) => segment);

/** A link, and an address without https:// at the endings people write most: X makes a link of both. */
const LINK = /https?:\/\/[^\s]+|(?<![@\w.-])(?:[a-z0-9-]+\.)+(?:com|net|org|io|co|app|dev|ai|me|tv|info|shop|store|es|br|ar|mx|cl|pe|uy|pt|eu|uk|us)(?![\w-])(?:\/[^\s]*)?/giu;
/** What counts as one on X; the rest counts as two. */
const isLight = (code: number) => code <= 0x10ff || (code >= 0x2000 && code <= 0x200d) || (code >= 0x2010 && code <= 0x201f) || (code >= 0x2032 && code <= 0x2037);

function onX(text: string): number {
  let links = 0;
  const rest = text.normalize('NFC').replace(LINK, () => {
    links++;
    return '';
  });
  return lettersOf(rest).reduce((sum, letter) => sum + (isEmoji(letter) ? 2 : [...letter].reduce((all, one) => all + (isLight(one.codePointAt(0)!) ? 1 : 2), 0)), links * 23);
}

export function postLength(platform: string, text: string): number {
  if (platform === 'twitter') return onX(text);
  if (platform === 'bluesky') return lettersOf(text).length;
  if (platform === 'threads') return lettersOf(text).reduce((sum, letter) => sum + (isEmoji(letter) ? new TextEncoder().encode(letter).length : letter.length), 0);
  return text.length;
}
