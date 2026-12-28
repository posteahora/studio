// How few chances there are: some of the hearts break. Over the head.
// Props: count (up to five), lost, label. times: when they go.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/tries.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/tries.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
