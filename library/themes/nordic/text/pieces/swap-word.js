// One phrase, three endings: the small words stand on the line, the large ones under it take each other's place. For "you can start
// with a wall, a lamp, a colour". Stands over the speaker. Props: say, words (two or three, short). times: when each word is said.
import {LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {say: 'Start with', words: ['one wall', 'one lamp', 'one colour']};

export const mount = piece(defaults, {
  draw: ({shade, line, ups, swap, ease}, {say, words}, t) => shade() + ups(24, 420, say, WHITE, t, .45) + line(432, ease(t, .1, .7), WHITE) + swap(24, 488, words.filter(Boolean), [.8, 1.9, 2.9], LARGE, WHITE, t),
  beats: [.8, 1.9, 2.9],
}, {over: true});
