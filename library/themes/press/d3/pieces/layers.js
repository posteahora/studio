// What a sum is made of, as slabs laid on each other. A full screen.
// Props: title, items ({label, value}, two to four), unit. times: each slab.
import {layers} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true};
export const {defaults} = layers;
export const mount = make(layers);
