// Where it happens: the place over the whole frame, the speaker in a round window. A full screen.
// Props: images (one: the place), place, note. times: the place is named.
import {place} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = place;
export const mount = make(place);
