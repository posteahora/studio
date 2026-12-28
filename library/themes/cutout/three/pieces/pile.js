// A pile of issues grows, one for each thing done, with the figure over it. A full screen.
// Props: images (the covers), value, label. times: the figure.
import {pile} from '/library/_shared/calm/three.js';
import {solid} from '../../solid.js';

export const meta = {duration: 3.8, opens: true, says: true};
export const {defaults} = pile;
export const mount = solid(pile);
