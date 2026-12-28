// The page of an app in a store: its icon, the stars, its screens, and "Get" is pressed and loads. For promoting an app, "download it
// here". Props: name, title (one line), value (the rating), note (how many), text (the button), items (3 pictures of its screens), src (the icon).
import {app, out, span, glide, land, plain, list, number, object, PLACES, PI} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {name: 'Your app', title: 'Plans your week in a minute', value: 4.9, note: '12 thousand ratings', text: 'Get', after: 'Open', src: PLACES[5], items: [{}, PLACES[4], PLACES[1]]};

export const mount = app(defaults, {beats: [.4, 1.8]}, {name: 'Apps', icon: 'grid', tone: 'day', accent: '#2F6BFF', full: true}, (a, p) => {
  const icon = a.show(p.src), shows = list(p.items, 3, defaults.items).map(e => a.show(typeof e === 'string' ? e : object(e).src));
  return (t, c) => {
    a.pic(icon, 40, 140, 230, 230, 56); a.text(plain(p.name, 20), 310, 182, 66, {w: 700, max: 610}); a.text(plain(p.title, 34), 310, 246, 40, {fill: a.soft, max: 610});
    const press = span(t, 1.8, .3), load = span(t, 2.05, .7), on = t > 2.8; if (load > 0 && !on) { c.lineWidth = 9; c.strokeStyle = a.edge; c.beginPath(); c.arc(352, 328, 36, 0, 2 * PI); c.stroke(); c.strokeStyle = a.accent; c.beginPath(); c.arc(352, 328, 36, -PI / 2, -PI / 2 + 2 * PI * load); c.stroke(); } else a.button(plain(on ? p.after : p.text, 12), 310, 284, 240, 88, {press, z: 46});
    a.rule(416); a.text(number(p.value).toFixed(1), 48, 482, 78, {w: 700}); [0, 1, 2, 3, 4].forEach(i => a.come(land(span(t, .5 + i * .08, .3)), () => a.icon('star', 230 + i * 62, 480, 54, '#F2B72E', {solid: true}))); a.text(plain(p.note, 24), 916, 482, 38, {fill: a.soft, al: 'right', max: 350}); a.rule(548);
    shows.forEach((show, i) => a.come(out(span(t, .6 + i * .15, .4)), () => { const x = 40 + i * 440 - glide(span(t, 2.6, .8)) * 300; a.box(x - 6, 584, 424, 700, 52, a.edge); if (show.own) a.shot(x, 590, 412, 700, 46); else a.pic(show, x, 590, 412, 700, 46); }, 60));
  };
});
