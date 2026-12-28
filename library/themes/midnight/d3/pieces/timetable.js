// What is done in which week: bars on a grid. A full screen.
// Props: title, items ({label, from, to}, two to five), columns (their names). times: each bar.
import {timetable} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true};
export const {defaults} = timetable;
export const mount = make(timetable);
