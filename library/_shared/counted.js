/** An amount on its way up to what the storyboard says ("+1,200", "1.200", "2.4 m"), in the storyboard's own way of writing it. */
export function countUp(value, q) {
  const s = String(value), m = s.match(/\d[\d.,]*\d|\d/); if (q >= 1 || !m) return s;
  const sep = /^\d{1,3}([.,]\d{3})+$/.test(m[0]) ? m[0].match(/[.,]/)[0] : null, cut_ = sep ? null : m[0].match(/^(\d+)[.,](\d+)$/), n = sep ? Number(m[0].replace(/[.,]/g, '')) : Number(m[0].replace(',', '.')) || 0;
  const now = sep ? String(Math.round(n * q)).replace(/\B(?=(\d{3})+$)/g, sep) : cut_ ? (n * q).toFixed(Math.min(6, cut_[2].length)).replace('.', m[0][cut_[1].length]) : String(Math.round(n * q));
  return s.slice(0, m.index) + now + s.slice(m.index + m[0].length);
}
