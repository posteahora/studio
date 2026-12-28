// What to do now, as a button that is pressed. Under the face.
// Props: text (one to three words), note, sign. times: when it is said.
import {button} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.2, over: true, live: true};
export const {defaults} = button;
export const mount = make(button);
