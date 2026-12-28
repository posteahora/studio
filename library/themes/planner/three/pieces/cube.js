// A cube turns a new side with every point: a picture of the user's and its name. A full screen.
// Props: images (three or four), title, names (three or four). times: each side.
import {cube} from '/library/_shared/calm/three.js';
import {solid} from '../../solid.js';

export const meta = {duration: 4.4, opens: true, says: true};
export const {defaults} = cube;
export const mount = solid(cube);
