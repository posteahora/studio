import {check, cursor, dark, fade, group, io, land, light, list, main, mix, mute, num, object, paper, plates, rect, soft, span, words} from '../../objects.js';

// A time is picked and the booking is confirmed: clinics, salons, consultations. Props: day, month, slots (three), pick (0 to 2), prompt, done. times[0]: the cursor sets off.
export const meta = {duration: 3, live: true};
export const defaults = {day: 'TUESDAY 14', month: 'JANUARY', slots: ['10:00', '10:30', '11:00'], pick: 1, prompt: 'Choose your time', done: 'Booking confirmed'};

export const mount = object('chest', [0.6], (t, props) => {
  const on = t > 1.3,
    c = io(span(t, 0.6, 0.6));
  const slots = list(props.slots, 3),
    pick = Math.round(num(props.pick, 0, 2, 1));
  return plates(
    t,
    group(
      paper(
        120,
        1215,
        760,
        350,
        rect(0, 0, 760, 96, dark) +
          words(props.day, 40, 72, 80, 420, light) +
          words(props.month, 724, 72, 60, 220, main, 'end') +
          slots
            .map((s, i) => {
              const x = 34 + i * 238,
                m = i == pick && on;
              return rect(x, 136, 216, 112, m ? main : soft) + words(s, x + 108, 220, 86, 190, dark, 'middle');
            })
            .join('') +
          (on ? fade(span(t, 1.4, 0.15), check(60, 300, 24, dark, 12) + words(props.done, 112, 322, 62, 600, dark)) : words(props.prompt, 38, 322, 62, 680, mute)),
      ),
      `transform="translate(0 ${(1 - land(span(t, 0.05, 0.45))) * 800})"`,
    ) + cursor(mix(960, 322 + pick * 238, c) + 300 * io(span(t, 1.5, 0.5)), mix(1700, 1430, c) + 230 * io(span(t, 1.5, 0.5)), t > 1.2 && t < 1.38 ? 0.88 : 1),
  );
});
