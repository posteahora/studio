// Seconds that run: a bomb with a burning fuse, over the head. For exercises and quick tasks.
// Props: value (seconds, counted in real time), label.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/timer.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/timer.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 5, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
