import {circle, cut, dark, field, grey, land, light, main, mix, mute, object, place, rise, span, words} from '../../objects.js';

// A switch flips: "turn this setting on", "automatically". Props: off, on. times[0]: it flips.
export const meta = {duration: 3, live: true};
export const defaults = {off: 'OFF', on: 'ON'};

export const mount = object('field', [0.95], (t, props) => {
  const q = land(span(t, 0.95, 0.32)),
    on = q > 0.5;
  return field(
    t,
    place(
      490,
      1365 + rise(t),
      -4,
      1,
      `<rect x="-270" y="-125" width="540" height="250" rx="125" fill="${on ? main : grey}"/>` +
        (on ? words(props.on, -175, 58, 170, 235, dark) : words(props.off, 205, 54, 150, 235, mute, 'end')) +
        cut(c => circle(mix(-145, 145, q), 0, 98, c), light, 200, 0.12, mix(-125, 165, q)),
    ),
  );
});
