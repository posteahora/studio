// Three slanted panels with the speaker, each larger than the last, for a surprise or a doubt; the head is whole in every one.
// Props: items (up to three words or short lines, one for a panel). times: each panel.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/reaction.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/reaction.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
