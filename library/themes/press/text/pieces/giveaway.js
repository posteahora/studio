// A prize and what to do to win it. A full screen.
// Props: images (one: the prize), title, items (two or three things to do), note (when the winner is named). times: each thing to do.
import {giveaway} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.8, says: true, live: true};
export const {defaults} = giveaway;
export const mount = make(giveaway);
