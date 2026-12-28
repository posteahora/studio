// The user's pictures fly in and stand round the drawn speaker like panels torn from a page. A full screen.
// Props: images (four to six), title. times: the title.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/gallery.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/gallery.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.8, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
