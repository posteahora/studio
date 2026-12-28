// A figure that counts up. Under the face.
// Props: value, label (one to three words). times: when it is said.
import {score} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3, over: true, live: true};
export const {defaults} = score;
export const mount = make(score);
