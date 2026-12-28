// Seconds that run, with a line that grows shorter. Under the face. For exercises and quick tasks.
// Props: value (seconds, counted in real time), label.
import {timer} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 5, over: true, live: true};
export const {defaults} = timer;
export const mount = make(timer);
