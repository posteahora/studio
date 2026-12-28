// Two to four things and what comes out of them, each with its picture. A full screen.
// Props: images (one for each thing, then the result), title, items (one word or two each), result. times: each thing, then the result.
import {recipe} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.8, says: true, live: true};
export const {defaults} = recipe;
export const mount = make(recipe);
