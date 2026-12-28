// The speaker, cut out and smaller, stands before a picture of the user's that fills the frame, and shows it. A full screen.
// Props: images (one: a place, a product, a screenshot), title (two to five words). times: the title.
import {before_picture} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = before_picture;
export const mount = make(before_picture);
