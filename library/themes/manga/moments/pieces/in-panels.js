// A page of the story: the speaker in the large panel, two pictures of the user's in the small ones, a line of the narrator in each. A full screen.
// Props: images (two), items (two or three short lines: the speaker's, then one for each picture). times: each panel.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/in-panels.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/in-panels.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
