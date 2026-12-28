// Someone's comment or question on the strip under the face, to be answered in words. Over the shot.
// Props: name, text (three to nine words). times: when it is read out.
import {comment} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, says: true, live: true};
export const {defaults} = comment;
export const mount = make(comment);
