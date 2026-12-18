/**
 * Links from the studio to posteahora.com carry UTM tags, so PosteAhora's analytics can tell visits that came from
 * the studio (and from which spot in it) apart from every other source.
 */
export function posteahoraLink(content: string, path = '/') {
  const url = new URL(path, 'https://posteahora.com');
  url.searchParams.set('utm_source', 'posteahora-studio');
  url.searchParams.set('utm_medium', 'app');
  url.searchParams.set('utm_campaign', 'studio');
  url.searchParams.set('utm_content', content);
  return url.toString();
}
