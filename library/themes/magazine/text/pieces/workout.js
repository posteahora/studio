// An exercise: how many, how many rounds are done, what comes next. A full screen.
// Props: images (one: the exercise), name, value, unit, rounds, done, next. times: the number is said.
import {workout} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4, says: true, live: true};
export const {defaults} = workout;
export const mount = make(workout);
