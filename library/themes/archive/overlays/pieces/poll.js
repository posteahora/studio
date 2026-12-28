// How people answered, as two bars that fill. Under the face.
// Props: question, items (two {label, value}, in per cent).
import {poll} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, live: true};
export const {defaults} = poll;
export const mount = make(poll);
