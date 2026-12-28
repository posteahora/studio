// A page in a browser is scrolled and the pointer presses what matters. For your site, a landing page, somebody's page you talk about.
// Props: title (the address), src (a tall picture of the page; without it a sample one is drawn), text (the button of the sample).
import {app, out, span, glide, plain, mix, PLACES, range} from '../../app.js';

export const meta = {duration: 5, live: true, opens: true};
export const defaults = {title: 'your-site.com', text: 'Book a visit', src: '', heading: 'Kitchens in ten days'};

export const mount = app(defaults, {beats: [.4, 2.4]}, {name: p => p.title, icon: 'globe', tone: 'day', accent: '#2F6BFF', full: true}, (a, p) => {
  const page = p.src ? a.show(p.src) : null, pics = page ? [] : PLACES.map(src => a.show(src));
  return (t, c) => {
    const q = glide(span(t, .7, 1.7)); a.rule(118, 0, 960);
    a.clip(0, 120, 960, 1110, 0, () => {
      if (page) { const i = page.picture, w = i.videoWidth || i.naturalWidth || i.width, h = i.videoHeight || i.naturalHeight || i.height, high = 960 * h / w; c.drawImage(i, 0, 120 - Math.max(0, high - 1110) * q, 960, high); return; }
      c.translate(0, -q * 620); a.wide(0, 120, 960, 700); a.box(0, 600, 960, 220, 0, 'rgba(0,0,0,.5)'); a.text(plain(p.heading, 26), 48, 710, 84, {w: 700, fill: '#FFFFFF'}); range(4).forEach(i => a.pic(pics[i], 40 + i % 2 * 450, 860 + Math.floor(i / 2) * 330, 430, 310, 28)); a.box(40, 1540, 880, 250, 40, a.panel); a.button(plain(p.text, 18), 220, 1605, 520, 116, {press: span(t, 2.75, .3), z: 50});
    });
    const x = mix(700, page ? 480 : 610, glide(span(t, 1.8, .8))), y = mix(520, page ? 700 : 1075, glide(span(t, 1.8, .8))), z = 1 - .15 * Math.sin(span(t, 2.75, .3) * Math.PI); c.save(); c.translate(x, y); c.scale(z * 3.4, z * 3.4); const arrow = new Path2D('M0 0v19l4.6-4.3 3 7 3.2-1.4-3-6.8H14z'); c.fillStyle = '#17181A'; c.strokeStyle = '#FFFFFF'; c.lineWidth = 2; c.stroke(arrow); c.fill(arrow); c.restore();
  };
});
