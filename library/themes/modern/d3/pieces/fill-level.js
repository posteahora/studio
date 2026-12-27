import {clip, dark, io, light, line, main, mute, num, object, poly, span, words} from '../../objects.js';
import {LEFT, page, RIGHT} from '../../charts.js';

// The whole frame fills up to the share of a goal, and the figure changes colour where the level covers it. For a goal, a
// collection, seats sold. Props: share (0 to 1), note (under the figure), goal (at the top line). times: when it fills.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {share: .82, note: 'of the goal', goal: 'Goal: 100 clients'};

export const mount = object('screen', [.45], (t, props) => {
  const share = num(props.share, 0, 1, .82), q = io(span(t, .45, 1.5)), y = 1960 - (share < 1 ? 1560 * share : 1960) * q, wave = Math.sin(t * 3.2) * 26 * (1 - span(t, 1.9, .9)) * (share < 1 ? 1 : 0), level = [[-300, y + 109 + wave], [1300, y - 98 - wave], [1300, 2300], [-300, 2300]];
  const goal = ink => words(props.goal, LEFT + 4, 308, 60, RIGHT - LEFT, ink), figure = ink => words(`${Math.round(share * 100 * q)}%`, 470, 1080, 470, 780, ink, 'middle') + words(props.note, 470, 1210, 124, 780, ink, 'middle');
  return page(t, dark, figure(light) + goal(mute) + poly(level, main) + clip(poly(level, '#000'), figure(dark) + goal(dark)) + line('M-200 330H1300', y < 350 ? dark : mute, 6, 'stroke-dasharray="30 22"'));
});
