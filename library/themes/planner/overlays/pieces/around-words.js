// Short words that stand round the head: doubts, questions, what people say. Behind the back.
// Props: items (three to five, one or two words each). times: each of them.
import {around_words} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, over: true, wraps: true, says: true, live: true, person: true};
export const {defaults} = around_words;
export const mount = make(around_words);
