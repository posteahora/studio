// A program or a site on the screen of a phone, and what it does. A full screen.
// Props: images (one: its screen), title, items (two or three, one to three words each). times: each thing it does.
import {app} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, says: true, live: true};
export const {defaults} = app;
export const mount = make(app);
