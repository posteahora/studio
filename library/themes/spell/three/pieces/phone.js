// A thick phone turns to the viewer with the user's picture or reel on it, and signs stand round it. A full screen.
// Props: images (one), title, note, signs (up to three). times: the signs.
import {phone} from '/library/_shared/calm/three.js';
import {solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const {defaults} = phone;
export const mount = solid(phone);
