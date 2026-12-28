// The user's pictures go round the speaker at the height of the chest: behind the back and before it, never before the face. Laid over the shot with "behind": "around".
// Props: images (three to six), note. times: the note.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/orbit-cards.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/orbit-cards.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 4, wraps: true, over: true, person: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
