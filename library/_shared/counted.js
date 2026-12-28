/** An amount as somebody writes it ("48,200", "1.200", "2.4 m"): where its digits stand in the text, what they are worth and how they are written. */
function read(value) {
  const s = String(value), m = s.match(/\d[\d.,]*\d|\d/); if (!m) return null;
  const sep = /^\d{1,3}([.,]\d{3})+$/.test(m[0]) ? m[0].match(/[.,]/)[0] : null, cut_ = sep ? null : m[0].match(/^(\d+)[.,](\d+)$/), n = sep ? Number(m[0].replace(/[.,]/g, '')) : Number(m[0].replace(',', '.')) || 0;
  return {s, m, sep, cut: cut_, n};
}
/** What an amount is worth, 0 where there is none. The word after it ("k", "m") is not counted in. */
export const amountOf = value => read(value)?.n ?? 0;
/** An amount on its way up to what the storyboard says ("+1,200", "1.200", "2.4 m"), in the storyboard's own way of writing it. */
export function countUp(value, q) {
  const found = read(value); if (q >= 1 || !found) return String(value);
  const {s, m, sep, cut, n} = found;
  const now = sep ? String(Math.round(n * q)).replace(/\B(?=(\d{3})+$)/g, sep) : cut ? (n * q).toFixed(Math.min(6, cut[2].length)).replace('.', m[0][cut[1].length]) : String(Math.round(n * q));
  return s.slice(0, m.index) + now + s.slice(m.index + m[0].length);
}
