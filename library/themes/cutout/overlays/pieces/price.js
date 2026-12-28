// A price that drops: the old one is struck out. Under the face.
// Props: name, old (may be left out), price. times: the new price.
import {price} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, over: true, live: true};
export const {defaults} = price;
export const mount = make(price);
