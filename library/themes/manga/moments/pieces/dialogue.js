// Someone asks, the speaker answers: the speaker in a panel, the two lines in balloons. A full screen.
// Props: who (who asks), question, answer. times: the question, the answer.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/dialogue.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/dialogue.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
