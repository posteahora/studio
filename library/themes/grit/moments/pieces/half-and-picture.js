// A picture of the user's above, the speaker below, a line on each. A full screen.
// Props: images (one), one (about the speaker), two (about the picture). times: the picture.
import {half_and_picture} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.8, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = half_and_picture;
export const mount = make(half_and_picture);
