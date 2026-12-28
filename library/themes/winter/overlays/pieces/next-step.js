// Which step this is and what it is. Under the face.
// Props: number, of, text (two to four words).
import {next_step} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3, over: true, live: true};
export const {defaults} = next_step;
export const mount = make(next_step);
