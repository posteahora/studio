// Which day of how many, with a row of marks. Under the face.
// Props: label, value, of, note.
import {day_count} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3, over: true, live: true};
export const {defaults} = day_count;
export const mount = make(day_count);
