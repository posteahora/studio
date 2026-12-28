// An exercise: how many, how many rounds are done, what comes next. A full screen.
// Props: images (one: the exercise), name, value, unit, rounds, done, next. times: the number is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/workout.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/workout.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
