// A lens runs over a drawing of the user's picture and shows it in colour under the glass; the speaker is in the corner. A full screen.
// Props: images (one), label (what to notice), x, y (where the lens stops, 0 to 1). times: the lens stops.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/look-closer.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/look-closer.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.8, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
