// Two pictures of the user's in one frame, one above the other. A full screen.
// Props: images (two), names (two), note. times: the second picture.
import {before_after} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.8, says: true, live: true};
export const {defaults} = before_after;
export const mount = make(before_after);
