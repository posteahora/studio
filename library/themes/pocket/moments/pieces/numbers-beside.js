// Three figures beside the speaker: a large one above, two in a column. A full screen.
// Props: items (two or three {value, label}). times: each figure.
import {numbers_beside} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 4, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = numbers_beside;
export const mount = make(numbers_beside);
