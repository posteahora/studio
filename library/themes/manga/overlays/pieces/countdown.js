// How much time is left, over the head.
// Props: value, unit, label. times: the figure.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/countdown.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/countdown.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
