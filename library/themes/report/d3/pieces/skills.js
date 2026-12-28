// Marks out of ten for several things. A full screen.
// Props: title, items ({label, value}, two to five), of. times: each mark.
import {skills} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true};
export const {defaults} = skills;
export const mount = make(skills);
