// A choice and what each way leads to; the better one is in the colour. A full screen.
// Props: question, items (two {label, value}: the choice and what follows), good (the number of the better one). times: the first way, the second, the ring.
import {fork} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.8, says: true, live: true};
export const {defaults} = fork;
export const mount = make(fork);
