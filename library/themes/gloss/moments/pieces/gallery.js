// The user's pictures stand round the speaker's window. A full screen.
// Props: images (four to six), title. times: the title.
import {gallery} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.8, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = gallery;
export const mount = make(gallery);
