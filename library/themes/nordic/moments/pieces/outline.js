// A thin line runs round the speaker, the room gives way to the paper, and their name stands above the head. For introductions.
// Props: name (up to three words), role. times: when the name is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {name: 'Clara Vidal', role: 'small houses'};

export const mount = piece(defaults, {
  draw({paper, live, person, contour, clip, fade, up, ups, K, W, headTop, stay, bye, ease, clamp}, {name, role}, t, {left}) {
    const room = stay(t, 1, .7, left), dy = clamp(196 - headTop, 0, 120) * stay(t, 1, .8, left), top = 640 - 640 * ease(t, .2, 1.1);
    return paper() + fade(1 - room, live(0, dy)) + clip(0, top, 360, 640 - top, contour(0, dy, room > .5 ? K : W)) + person(0, dy) + fade(bye(left), up(24, 128, name, 50, K, t, 1.5) + ups(25, 158, role, K, t, 1.7));
  },
  beats: [1.5],
}, {shot: true, stands: 4.4});
