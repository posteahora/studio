// A message that has just come. Under the face.
// Props: images (one, may be left out), name, text.
import {notification} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.2, over: true, live: true};
export const {defaults} = notification;
export const mount = make(notification);
