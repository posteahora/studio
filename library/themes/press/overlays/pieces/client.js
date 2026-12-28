// What a client said, with their name and stars. Under the face.
// Props: name, text (three to eight words), stars (0 for none).
import {client} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, live: true};
export const {defaults} = client;
export const mount = make(client);
