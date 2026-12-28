// The speaker steps out of the frame: the head stands past the edge of a window with a picture behind. A full screen.
// Props: images (one: the place behind), title (one to three words), note. times: the title.
import {steps_out} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = steps_out;
export const mount = make(steps_out);
