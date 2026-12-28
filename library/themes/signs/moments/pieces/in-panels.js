// The speaker large and two pictures of the user's below, a short line on each. A full screen.
// Props: images (two), items (two or three short lines: the speaker's, then one for each picture). times: each panel.
import {in_panels} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = in_panels;
export const mount = make(in_panels);
