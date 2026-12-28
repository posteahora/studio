// A flat, a car or a course at a glance: its picture, its price and three or four facts. A full screen.
// Props: images (one), title, price, items ({label, value}). times: the price, then the facts.
import {passport} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, says: true, live: true};
export const {defaults} = passport;
export const mount = make(passport);
