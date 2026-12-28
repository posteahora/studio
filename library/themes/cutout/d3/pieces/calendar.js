// Days of a month crossed off one by one. A full screen.
// Props: title, value (how many are done), of (28 to 31), label. times: the figure.
import {calendar} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true};
export const {defaults} = calendar;
export const mount = make(calendar);
