// A program with its picture, stars and a button. Under the face.
// Props: images (one: its icon), name, text, stars, button.
import {app_card} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, live: true};
export const {defaults} = app_card;
export const mount = make(app_card);
