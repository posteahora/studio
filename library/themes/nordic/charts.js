// What the Nordic theme's diagrams share: a storyboard's names and figures read as numbers, and labels kept off each other.
// Every length, height and area is counted from zero, true to the figures.
import {amountOf, countUp} from '/library/_shared/counted.js';

export {amountOf, countUp};
/** The rows a diagram has: every name with its figure as it is written (`said`) and as a number (`v`), and how it stands to the greatest (`share`). */
export function rowsOf(names, values, least = 1) {
  const all = names.map((name, i) => ({name, said: values[i] ?? '', v: Math.max(0, amountOf(values[i]))})), rows = all.filter((r, i) => i < least || r.name || r.said), most = Math.max(1e-9, ...rows.map(r => r.v));
  return rows.map(r => ({...r, share: r.v / most}));
}
/** Numbers written in one string ("1 2 3"), up to `most` of them. */
export const listOf = (text, most = 40) => String(text).split(/[\s,;]+/).map(Number).filter(Number.isFinite).slice(0, most);
/** Heights moved apart so that no two are closer than `gap`, each as near as it can be to where it belongs. */
export function apart(ys, gap) {
  const order = ys.map((y, i) => [y, i]).sort((a, b) => a[0] - b[0]), out = [...ys];
  for (let turn = 0; turn < 12; turn++) for (let j = 1; j < order.length; j++) { const [a, b] = [order[j - 1][1], order[j][1]], less = gap - (out[b] - out[a]); if (less > 0) { out[a] -= less / 2; out[b] += less / 2; } }
  return out;
}
