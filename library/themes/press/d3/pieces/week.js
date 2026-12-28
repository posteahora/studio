// Seven days or hours: which one is the strongest. A full screen.
// Props: title, items ({label, value}, up to seven), best (its number), note. times: the strongest.
import {week} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4, opens: true, says: true, live: true};
export const {defaults} = week;
export const mount = make(week);
