// What a client or the speaker once said, word after word, over a picture of the user's; a small round portrait beside the name. A full screen.
// Props: images (one), text (up to twelve words), name, role. times: the words, the name.
import {quote} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = quote;
export const mount = make(quote);
