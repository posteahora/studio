// Cards lie with their backs up and turn over one after the other: what you get. A full screen.
// Props: images, title, names (three, one or two words each). times: each card.
import {flip_cards} from '/library/_shared/calm/three.js';
import {solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const {defaults} = flip_cards;
export const mount = solid(flip_cards);
