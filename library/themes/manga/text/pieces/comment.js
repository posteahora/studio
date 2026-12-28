// Someone's comment or question in a balloon beside the speaker, to be answered in words. Over the shot.
// Props: name, text (three to nine words). times: when it is read out.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/comment.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/comment.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true, says: true, person: true};
export {defaults};
export const mount = inManga(drawn);
