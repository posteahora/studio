// Where people leave: bars that grow shorter, the deepest fall in the colour. A full screen.
// Props: title, items ({label, value}, three to six), unit. times: the deepest fall.
import {who_stays} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true};
export const {defaults} = who_stays;
export const mount = make(who_stays);
