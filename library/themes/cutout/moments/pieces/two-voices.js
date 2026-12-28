// The speaker argues with themselves: the same face twice, one line each, the one that wins stays live. A full screen.
// Props: one, two (short lines). times: each line.
import {two_voices} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 4, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = two_voices;
export const mount = make(two_voices);
