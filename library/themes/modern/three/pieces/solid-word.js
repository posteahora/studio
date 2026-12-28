import {fall, glide, mix, out, plain, scene, span, PI} from '/library/_shared/scene3d.js';

// One word as heavy solid letters that drop one by one. For the single word that matters: new, free, sale. Props: word (2 to 9
// letters), text (the plate under it). times: when the plate lands.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {word: 'NEW', text: 'photography course'};

export const mount = scene(defaults, {beats: [1.35], lift: 90}, (k, p, s) => {
  const {C} = k, word = s.letters(plain(p.word, 9).toUpperCase() || ' ', 7.4, 3.2, C.light, C.step), order = i => (i * 3 + 2) % 5; s.scene.add(word); s.floor(-4.1, 0.5);
  return t => {
    word.rotation.set(0.06, mix(-0.62, -0.3, glide(span(t, 0.2, 3.4))), 0); word.scale.setScalar(Math.min(1, 9.6 / word.wide)); word.position.set(0, -0.4, -1);
    word.children.forEach((letter, i) => { const at = 0.15 + order(i) * 0.12, down = span(t, at, 0.42); letter.position.y = (1 - fall(down)) * 26 + Math.sin(span(t, at + 0.42, 0.25) * PI) * 0.5; letter.rotation.z = (1 - down) * (i % 2 ? 0.25 : -0.25); });
    return {back: c => k.ground(c, C.dark, C.main, 1250, 1050), front: c => k.plate(c, plain(p.text, 28), 540, 1318, 120, C.dark, C.light, out(span(t, 1.35, 0.35)), 'center')};
  };
});
