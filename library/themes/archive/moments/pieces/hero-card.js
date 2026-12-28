// Who the speaker is: the name, the trade and what they are good at, over their window. A full screen.
// Props: name, role, items (two or three {label, value}, out of ten). times: the name, then each mark.
import {hero_card} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = hero_card;
export const mount = make(hero_card);
