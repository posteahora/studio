// What the diagrams of the theme (d3/pieces) share: the title, the rows of a storyboard as numbers, and the signs of the networks.
import {amountOf} from '/library/_shared/counted.js';

/** Labels and values side by side: [{label, shown, v}], without the places nobody filled. `v` is never below 0. */
export const rowsOf = (labels, values) => values.map((shown, i) => ({label: labels[i] ?? '', shown: String(shown), v: amountOf(shown)})).filter(row => row.shown !== '');
/** The greatest of the values, never 0. */
export const mostOf = rows => Math.max(1e-9, ...rows.map(row => row.v));
/** The title over a diagram: one or two lines, `c2` the colour of the second. */
export const heading = ({come, T}, t, [first, second], c, c2 = c) => come(t, 0, -40, 0, T(28, 96, first, 44, c, {fit: 304})) + (second ? come(t, .1, -40, 0, T(28, 142, second, 44, c2, {fit: 304})) : '');
/** The sign of the network a label names, or -1 (k.net draws it). */
export const networkOf = label => [/insta/i, /tik\s*tok/i, /you\s*tube/i, /facebook/i].findIndex(name => name.test(label));
