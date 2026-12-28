// First, second and third place with the user's pictures on them. A full screen.
// Props: images (three), title, names (three, best first). times: third, second, first.
import {podium} from '/library/_shared/calm/three.js';
import {solid} from '../../solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const {defaults} = podium;
export const mount = solid(podium);
