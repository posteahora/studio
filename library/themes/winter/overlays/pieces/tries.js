// How few chances there are: some of the marks go out. Under the face.
// Props: count (up to five), lost, label. times: when they go.
import {tries} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.2, over: true, live: true};
export const {defaults} = tries;
export const mount = make(tries);
