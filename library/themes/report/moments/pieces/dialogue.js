// Someone asks, the speaker answers: the question above, the answer on a strip. A full screen.
// Props: who (who asks), question, answer. times: the question, the answer.
import {dialogue} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = dialogue;
export const mount = make(dialogue);
