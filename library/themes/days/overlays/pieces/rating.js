// What clients give: the mark, its stars and how many of them. Under the face.
// Props: value, of, label.
import {rating} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.2, over: true, live: true};
export const {defaults} = rating;
export const mount = make(rating);
