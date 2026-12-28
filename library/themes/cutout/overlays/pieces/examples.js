// Two or three pictures of the user's side by side. Under the face.
// Props: images (two or three), labels (one for each, may be left out). times: each picture.
import {examples} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, live: true};
export const {defaults} = examples;
export const mount = make(examples);
