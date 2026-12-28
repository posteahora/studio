// The Studio's own caption styles, for every theme. The engine is ../captions.js; the names, moods and topics are in catalog.json.
// A storyboard names one ("captions": "clean") whatever its theme; a style the theme itself has under that name wins.
//
// The family's rules, so a new style belongs to it:
//   - at most two rows (the engine cuts a longer phrase); stickers, capsules and the one-word styles always one row
//   - inside x 120 to 853 and above y 1470 of a 1080x1920 frame, where every app leaves the picture free
//   - a word arrives with one soft move and settles; nothing bounces twice, nothing leaves by itself
//   - one accent colour, one emphasised word: the storyboard's emphasis, else the longest word of the phrase
//   - it differs from the others in shape, type or entrance, never in colour alone
// The Calm styles are plain letters. Over a bright or busy picture the player gives them a soft dark shade (`shade: true`).
import {esc, bare, clamp, eachWord, back} from '../captions.js';

const tx = w => esc(bare(w.text)), up = w => esc(bare(w.text).toUpperCase());
const key = w => (w.emph ?? 0) >= 1;
/** The one word a phrase is about. */
const keyWord = p => p.words.find(key) ?? p.words.reduce((a, b) => bare(b.text).length > bare(a.text).length ? b : a);
const long = p => Math.max(...p.words.map(w => bare(w.text).length));
const letters = list => list.reduce((n, w) => n + bare(w.text).length + 1, 0);
const ease = x => 1 - Math.pow(1 - clamp(x), 3);
/** How far word `w` has arrived at `t`: 0 to 1 over `len` seconds, starting `lead` seconds before it is said. */
const q = (w, t, len = .28, lead = .05) => ease((t - w.start + lead) / len);
const rise = (w, t, html) => { const k = q(w, t); return `<span style="display:inline-block;opacity:${k.toFixed(3)};transform:translateY(${((1 - k) * .28).toFixed(3)}em)">${html}</span>`; };
const soft = (w, t) => `<span style="display:inline-block;opacity:${q(w, t, .22).toFixed(3)}">${tx(w)}</span>`;
/** Two rows round the key word, its room held from the start so that nothing jumps: the words before it above; if there are none, the words after it below. */
const keyRows = p => { const word = keyWord(p), i = p.words.indexOf(word), above = p.words.slice(0, i), rest = p.words.slice(i + 1); return {key: word, above, after: above.length ? rest : [], below: above.length ? [] : rest}; };
const row = (name, list, t) => list.length ? ` <div class=${name}>${list.map(w => soft(w, t)).join(' ')}</div> ` : '';

const CENTRE = 'bottom:31.5%;left:21%;right:21%;text-wrap:balance', LEFT = 'bottom:31.5%;left:11.5%;right:21%;text-align:left;text-wrap:balance';
const LIFT = 'text-shadow:0 .03em .12em rgba(0,0,0,.45),0 0 .7em rgba(0,0,0,.35)';
const outline = width => `-webkit-text-stroke:${width}em #111;paint-order:stroke fill`;

/** `&` in the css is the style's own box. */
const style = ({css, ...rest}) => ({settles: true, ...rest, css: css.replaceAll('&', `.cap-${rest.id}`)});

/** Where each family these styles draw with is bundled: [file under library/themes/, font-weight]. */
export const FONTS = {
  'Anton': ['modern/fonts/files/Anton-Regular.ttf', '400'],
  'Archivo': ['editorial/fonts/files/Archivo-Variable.ttf', '100 900'],
  'Archivo Black': ['modern/fonts/files/ArchivoBlack-Regular.ttf', '400'],
  'Bangers': ['comic/fonts/files/Bangers-Regular.ttf', '400'],
  'Barlow Condensed': ['historical/fonts/files/BarlowCondensed-SemiBold.ttf', '600'],
  'Bodoni Moda': ['editorial/fonts/files/BodoniModa-Variable.ttf', '100 900'],
  'Cabin Sketch': ['chalkboard/fonts/files/CabinSketch-Bold.ttf', '700'],
  'DM Sans': ['modern/fonts/files/DMSans-Variable.ttf', '100 900'],
  'Hanken Grotesk': ['editorial/fonts/files/HankenGrotesk-Variable.ttf', '100 900'],
  'Instrument Serif Italic': ['editorial/fonts/files/InstrumentSerif-Italic.ttf', '400'],
  'Inter Tight': ['editorial/fonts/files/InterTight-Variable.ttf', '100 900'],
  'JetBrains Mono': ['blank/fonts/files/JetBrainsMono-Variable.ttf', '100 900'],
  'League Gothic': ['glass/fonts/files/LeagueGothic-Regular.ttf', '400'],
  'Lilita One': ['comic/fonts/files/LilitaOne-Regular.ttf', '400'],
  'Manrope': ['modern/fonts/files/Manrope-Variable.ttf', '100 900'],
  'Montserrat': ['glass/fonts/files/Montserrat-Variable.ttf', '100 900'],
  'Newsreader': ['editorial/fonts/files/Newsreader-Variable.ttf', '100 900'],
  'Newsreader Italic': ['editorial/fonts/files/Newsreader-Italic-Variable.ttf', '100 900'],
  'Outfit': ['modern/fonts/files/Outfit-Variable.ttf', '100 900'],
  'Permanent Marker': ['comic/fonts/files/PermanentMarker-Regular.ttf', '400'],
  'Playfair Display': ['editorial/fonts/files/PlayfairDisplay-Variable.ttf', '100 900'],
  'Press Start 2P': ['futuristic/fonts/files/PressStart2P-Regular.ttf', '400'],
  'Share Tech Mono': ['futuristic/fonts/files/ShareTechMono-Regular.ttf', '400'],
  'Space Grotesk': ['modern/fonts/files/SpaceGrotesk-Variable.ttf', '100 900'],
  'Special Elite': ['historical/fonts/files/SpecialElite-Regular.ttf', '400'],
  'Stardos Stencil': ['grunge/fonts/files/StardosStencil-Bold.ttf', '700'],
  'Titan One': ['comic/fonts/files/TitanOne-Regular.ttf', '400'],
  'Unbounded': ['modern/fonts/files/Unbounded-Variable.ttf', '100 900'],
};

export const styles = [
  // ---------- Calm ----------
  style({id: 'clean', font: 'DM Sans', group: {maxWords: 5, maxChars: 26}, shade: true,
    css: `&{${CENTRE};left:13%;right:21%;font:600 7.2cqw/1.2 "DM Sans";letter-spacing:-.025em;color:#fff;${LIFT}}`,
    render: (p, t) => eachWord(p,t,(w,i,on,said)=>`<span style="opacity:${(.42+.58*q(w,t,.2)).toFixed(3)}">${tx(w)}</span>`)}),
  style({id: 'fine-line', font: 'Hanken Grotesk', group: {maxWords: 4, maxChars: 22}, shade: true,
    css: `&{${LEFT};font:500 7.6cqw/1.34 "Hanken Grotesk";letter-spacing:-.02em;color:#fff;${LIFT}}
      & u{text-decoration:none;background:linear-gradient(#fff,#fff) no-repeat 0 96%;}`,
    render: (p, t) => eachWord(p,t,(w,i,on)=>{const n=p.words[i+1],o=n?1-q(n,t,.22):1,k=q(w,t,.3);return rise(w,t,`<u style="background-size:${(k*100).toFixed(0)}% .055em;background-position:${o<1?100:0}% 96%;${o<1?`background-size:${(o*100).toFixed(0)}% .055em;`:''}">${tx(w)}</u>`)})}),
  style({id: 'serif-line', font: 'Instrument Serif Italic', fonts: ["Instrument Serif Italic", "Inter Tight"], group: {maxWords: 4, maxChars: 26}, shade: true,
    css: `&{${LEFT};white-space:nowrap;color:#fff;${LIFT}}
      & .s{font:600 5.8cqw/1.25 "Inter Tight"}
      & .k{position:relative;display:inline-block;font-family:"Instrument Serif Italic";line-height:1;color:#FFD9C2}
      & .k span{display:inline-block}
      & u{position:absolute;left:0;right:0;bottom:.02em;height:.045em;background:#FFD9C2;transform-origin:0 50%}`,
    render: (p, t) => {const r=keyRows(p),k=q(r.key,t,.5)*125,size=Math.min(19,Math.max(11,(65-letters(r.after)*3.1)/(bare(r.key.text).length*.4)));return `${row('s',r.above,t)}<div><span class=k style="font-size:${size.toFixed(2)}cqw"><span style="-webkit-mask-image:linear-gradient(90deg,#000 ${(k-25).toFixed(1)}%,transparent ${k.toFixed(1)}%)">${tx(r.key)}</span><u style="transform:scaleX(${q(r.key,t,.6).toFixed(3)})"></u></span>${r.after.length?` <span class=s>${r.after.map(w=>soft(w,t)).join(' ')}</span>`:''}</div>${row('s',r.below,t)}`}}),
  style({id: 'big-quiet', font: 'Inter Tight', group: {maxWords: 3, maxChars: 17}, shade: true,
    css: `&{${LEFT};font:700 11cqw/1 "Inter Tight";letter-spacing:-.05em;color:#fff;${LIFT}}`,
    render: (p, t) => `<div style="font-size:${Math.min(11,62/(long(p)*.52)).toFixed(2)}cqw">${eachWord(p,t,(w)=>`<span style="display:inline-block;overflow:hidden;padding:.06em .04em .14em 0;margin-bottom:-.14em"><span style="display:inline-block;transform:translateY(${((1-q(w,t,.42))*115).toFixed(1)}%)">${tx(w)}</span></span>`)}</div>`}),
  style({id: 'into-focus', font: 'Manrope', group: {maxWords: 4, maxChars: 22}, shade: true,
    css: `&{${CENTRE};left:13%;font:700 7.4cqw/1.2 Manrope;letter-spacing:-.035em;color:#fff;${LIFT}}`,
    render: (p, t) => eachWord(p,t,w=>{const k=q(w,t,.36);return `<span style="display:inline-block;opacity:${k.toFixed(2)};filter:blur(${((1-k)*.35).toFixed(3)}em);transform:scale(${(1.14-.14*k).toFixed(3)})">${tx(w)}</span>`})}),
  style({id: 'magazine', font: 'Bodoni Moda', group: {maxWords: 3, maxChars: 18}, shade: true,
    css: `&{${CENTRE};left:11%;font-family:"Bodoni Moda";font-weight:500;line-height:1.16;text-transform:uppercase;color:#fff;${LIFT}}`,
    render: (p, t) => `<div style="font-size:${Math.min(9.4,64/(long(p)*.76)).toFixed(2)}cqw">${eachWord(p,t,w=>{const k=q(w,t,.5);return `<span style="display:inline-block;opacity:${k.toFixed(2)};letter-spacing:${(.02+.14*(1-k)).toFixed(3)}em;margin-right:-${(.14*(1-k)).toFixed(3)}em">${tx(w)}</span>`})}</div>`}),
  style({id: 'gains-weight', font: 'Inter Tight', group: {maxWords: 4, maxChars: 22}, shade: true,
    css: `&{${LEFT};font:300 8.4cqw/1.12 "Inter Tight";letter-spacing:-.035em;color:#fff;${LIFT}}`,
    render: (p, t) => eachWord(p,t,(w,i)=>{const n=p.words[i+1],k=q(w,t,.2),o=n?q(n,t,.3):0;return `<span style="font-weight:${Math.round(250+600*k-250*o)};opacity:${(.5+.5*k).toFixed(2)}">${tx(w)}</span>`})}),
  style({id: 'from-the-line', font: 'Hanken Grotesk', group: {maxWords: 4, maxChars: 24}, shade: true,
    css: `&{${LEFT};font:600 7cqw/1.2 "Hanken Grotesk";letter-spacing:-.025em;color:#fff;${LIFT}}
      & p{margin:0;display:inline-block;padding-left:.55em;border-left:.1em solid #FFB37A;overflow:hidden}`,
    render: (p, t) => `<p>${eachWord(p,t,w=>{const k=q(w,t,.36);return `<span style="display:inline-block;opacity:${k.toFixed(2)};transform:translateX(${((k-1)*1.1).toFixed(2)}em)">${tx(w)}</span>`})}</p>`}),
  // ---------- Business ----------
  style({id: 'business-bar', font: 'Archivo', group: {maxWords: 5, maxChars: 26},
    css: `&{${LEFT};font:600 6.7cqw/1.24 Archivo;color:#fff;letter-spacing:-.01em}
      & p{display:inline-block;margin:0;background:#0E1A2BF2;padding:.5em .75em .5em .8em;border-radius:.22em;border-left:.16em solid #E3B758}
      & b{font-weight:700;color:#F0CB78}`,
    render: (p, t) => `<p>${eachWord(p,t,(w,i,on,said)=>`<span style="opacity:${(.5+.5*q(w,t,.18)).toFixed(2)}">${key(w)||/\d/.test(w.text)?`<b>${tx(w)}</b>`:tx(w)}</span>`)}</p>`}),
  style({id: 'newspaper', font: 'Newsreader', fonts: ["Newsreader", "Newsreader Italic"], group: {maxWords: 5, maxChars: 27},
    css: `&{${LEFT};font:600 7.7cqw/1.1 Newsreader;color:#1B1916;letter-spacing:-.02em}
      & p{display:inline-block;margin:0;background:#F6F1E6;padding:.36em .6em .42em;border-top:.09em solid #1B1916;box-shadow:0 .5cqw 2cqw rgba(0,0,0,.25)}
      & i{font-family:"Newsreader Italic";font-style:normal;color:#B3261E}`,
    render: (p, t) => `<p>${eachWord(p,t,(w)=>`<span style="opacity:${(.28+.72*q(w,t,.2)).toFixed(2)}">${key(w)?`<i>${tx(w)}</i>`:tx(w)}</span>`)}</p>`}),
  style({id: 'film', font: 'DM Sans', group: {maxWords: 7, maxChars: 34},
    css: `&{bottom:31.5%;left:-20%;right:-20%;padding:9cqw 41cqw 9cqw 31.5cqw;text-wrap:balance;font:600 7cqw/1.24 "DM Sans";color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.72) 30%,rgba(0,0,0,.72) 70%,transparent)}
      & b{font-weight:800;color:#FFE9A8}`,
    render: (p)=>p.words.map(w=>key(w)?`<b>${tx(w)}</b>`:tx(w)).join(' ')}),
  style({id: 'console', font: 'JetBrains Mono', group: {maxWords: 4, maxChars: 22},
    css: `&{${LEFT};font:600 5.7cqw/1.4 "JetBrains Mono";letter-spacing:-.05em;color:#E8ECE9}
      & p{display:inline-block;margin:0;background:#101513F5;border-radius:.5em;padding:.55em .8em;box-shadow:inset 0 0 0 .05em #ffffff2b}
      & s{text-decoration:none;color:#5BE49B}
      & u{display:inline-block;width:.55em;height:1.02em;background:#5BE49B;vertical-align:-.14em}`,
    render: (p, t) => {const h=p.words.map(w=>{const s=bare(w.text),n=Math.ceil(clamp((t-w.start+.05)/Math.max(.08,(w.end-w.start)*.7))*s.length);if(!n)return `<span style="opacity:0">${tx(w)}</span>`;const last=n<s.length;return `${esc(s.slice(0,n))}${last?`<span style="opacity:.28">${esc(s.slice(n))}</span>`:''}`}).join(' ');return `<p><s>&gt;</s> ${h}</p>`}}),
  style({id: 'news-title', font: 'Barlow Condensed', group: {maxWords: 3, maxChars: 19},
    css: `&{${LEFT};right:19%;white-space:nowrap;font-family:"Barlow Condensed";font-weight:600;line-height:1.1;text-transform:uppercase;color:#10131A}
      & p{display:flex;width:max-content;margin:0}
      & s{width:.42em;background:#D8232A}
      & span.t{background:#fff;padding:.2em .5em .24em .4em}`,
    render: (p, t) => {const n=p.words.reduce((a,w)=>a+w.text.length+1,0),k=q(p.words[0],t,.34,.08);return `<p style="font-size:${Math.min(9,70/(n*.44+1.4)).toFixed(2)}cqw;clip-path:inset(0 ${((1-k)*100).toFixed(1)}% 0 0)"><s></s><span class=t>${eachWord(p,t,w=>`<span style="opacity:${(.25+.75*q(w,t,.14)).toFixed(2)}">${tx(w)}</span>`)}</span></p>`}}),
  style({id: 'cells', font: 'Space Grotesk', group: {maxWords: 4, maxChars: 22},
    css: `&{${LEFT};font:500 6.6cqw/1 "Space Grotesk";letter-spacing:-.03em;color:#fff}
      & p{margin:0;display:flex;flex-wrap:wrap}
      & b{font-weight:500;padding:.38em .45em .42em;margin:0 -.045em -.045em 0;border:.045em solid #ffffff70;background:#0B0F14EE}`,
    render: (p, t) => `<p>${eachWord(p,t,(w,i,on)=>{const k=q(w,t,.24);return `<b style="opacity:${k.toFixed(2)};${on?'background:#E9F0F5;color:#0B0F14':''}">${tx(w)}</b>`})}</p>`}),
  style({id: 'text-select', font: 'DM Sans', group: {maxWords: 5, maxChars: 27},
    css: `&{${LEFT};font:600 6.8cqw/1.36 "DM Sans";letter-spacing:-.025em;color:#15171C}
      & p{display:inline-block;margin:0;background:#fff;border-radius:.3em;padding:.35em .6em;box-shadow:0 .8cqw 3cqw rgba(0,0,0,.25)}
      & u{text-decoration:none;box-shadow:.0em 0 0 #A9CBFF;background:linear-gradient(#A9CBFF,#A9CBFF) no-repeat 0 0;padding:.06em .14em;margin:0 -.14em}
      & i{display:inline-block;width:.07em;height:1.15em;background:#1668E3;vertical-align:-.22em;margin:0 -.035em;position:relative}`,
    render: (p, t) => `<p>${eachWord(p,t,(w,i,on)=>`<u style="background-size:${(q(w,t,.24)*100).toFixed(0)}% 100%">${tx(w)}</u>${on?'<i></i>':''}`)}</p>`}),
  style({id: 'speech-bar', font: 'Archivo', group: {maxWords: 4, maxChars: 24},
    css: `&{${CENTRE};left:11%;font:600 6.8cqw/1.24 Archivo;letter-spacing:-.015em;color:#fff}
      & p{position:relative;display:inline-block;margin:0;background:#17181CF2;border-radius:.35em;padding:.42em .75em .62em;overflow:hidden}
      & s{position:absolute;left:0;bottom:0;height:.17em;background:#FFC53D}`,
    render: (p, t) => {const a=p.words[0].start,e=p.words.at(-1).end;return `<p>${p.words.map(tx).join(' ')}<s style="width:${(clamp((t-a)/(e-a))*100).toFixed(1)}%"></s></p>`}}),
  // ---------- Clear ----------
  style({id: 'card-marker', font: 'Montserrat', group: {maxWords: 3, maxChars: 17},
    css: `&{${CENTRE};font:800 7.6cqw/1.2 Montserrat;color:#16151A;letter-spacing:-.03em}
      & p{display:inline-block;margin:0;background:#fff;border-radius:.42em;padding:.3em .5em;box-shadow:0 1cqw 3cqw rgba(0,0,0,.28)}
      & b{display:inline-block;font-weight:800;border-radius:.24em;padding:0 .18em;margin:0 -.1em;color:#fff;background:#D93A28}`,
    render: (p, t) => `<p>${eachWord(p,t,(w,i,on,said)=>on?`<b>${tx(w)}</b>`:`<span style="opacity:${said?1:.45}">${tx(w)}</span>`)}</p>`}),
  style({id: 'fill-along', font: 'Outfit', group: {maxWords: 4, maxChars: 19},
    css: `&{${CENTRE};font:700 7.4cqw/1.2 Outfit;color:#fff}
      & p{display:inline-block;margin:0;border-radius:.95em;background:rgba(18,17,24,.9);padding:.34em .72em}
      & i{font-style:normal;background:linear-gradient(90deg,#8CF3C9 var(--q),#A9A8AE var(--q));-webkit-background-clip:text;color:transparent}`,
    render: (p, t) => `<p>${p.words.map((w,i)=>{const e=Math.min(p.words[i+1]?.start??w.end,w.end);return `<i style="--q:${(clamp((t-w.start)/Math.max(.05,e-w.start))*100).toFixed(0)}%">${tx(w)}</i>`}).join(' ')}</p>`}),
  style({id: 'two-ribbons', font: 'Archivo Black', fonts: ["Archivo Black", "Inter Tight"], group: {maxWords: 4, maxChars: 26},
    css: `&{${LEFT};right:11%;white-space:nowrap}
      & div{display:flex}
      & i{font-style:normal;margin-right:-.5px}
      & .s i{font:700 6cqw/1.2 "Inter Tight";background:#131217;color:#fff;padding:.26em .15em}
      & .k i{font-family:"Archivo Black";line-height:1.1;background:#C8FF3D;color:#131217;padding:.14em .14em .18em;letter-spacing:-.03em}
      & i:first-child{padding-left:.45em}
      & i:last-child{padding-right:.45em}`,
    render: (p, t) => {const r=keyRows(p),main=[r.key,...r.after];
      // each word brings its own piece of the ribbon, which unrolls from the left; a row nobody has said yet keeps its room
      const ribbon=(list,name,size)=>{const said=list.filter(w=>t>=w.start-.08);if(!list.length)return '';if(!said.length)return `<div class=${name} style="visibility:hidden"><i style="font-size:${size}cqw">&nbsp;</i></div> `;
        return `<div class=${name}>${said.map(w=>{const k=q(w,t,.32,.08);return `<i style="font-size:${size}cqw;clip-path:inset(0 ${((1-k)*100).toFixed(1)}% 0 0)"><span style="display:inline-block;transform:translateX(${((1-k)*-.35).toFixed(3)}em)">${tx(w)}</span></i>`}).join(' ')}</div> `};
      return ribbon(r.above,'s',6)+ribbon(main,'k',Math.min(12.5,58/(letters(main)*.62)).toFixed(2))+ribbon(r.below,'s',6)}}),
  style({id: 'bubble', font: 'Outfit', group: {maxWords: 4, maxChars: 20},
    css: `&{${LEFT};font:600 6.8cqw/1.22 Outfit;color:#fff}
      & p{position:relative;display:inline-block;margin:0;background:#1A6BEB;border-radius:.95em .95em .95em .2em;padding:.42em .8em .46em;transform-origin:0 100%}`,
    render: (p, t) => {const k=q(p.words[0],t,.3,.06);return `<p style="transform:scale(${(.72+.28*k).toFixed(3)});opacity:${clamp(k*2).toFixed(2)}">${eachWord(p,t,(w)=>rise(w,t,tx(w)))}</p>`}}),
  style({id: 'text-marker', font: 'Space Grotesk', group: {maxWords: 4, maxChars: 20},
    css: `&{${LEFT};right:17%;font:700 7.6cqw/1.36 "Space Grotesk";letter-spacing:-.04em;color:#15130A}
      & u{text-decoration:none;display:inline-block;line-height:1.1;padding:.06em .18em .1em;margin:0 -.13em;background:#FFE94A;border-radius:.5em .16em .42em .2em/.2em .5em .24em .4em}`,
    render: (p, t) => eachWord(p,t,(w,i)=>{const k=q(w,t,.26);return `<u style="clip-path:inset(0 ${((1-k)*100).toFixed(0)}% 0 0);transform:rotate(${[-1.2,.8,-.5][i%3]}deg)">${tx(w)}</u>`})}),
  style({id: 'capsules', font: 'Outfit', group: {maxWords: 3, maxChars: 18},
    css: `&{${CENTRE};left:10%;right:20%;white-space:nowrap;font-family:Outfit;font-weight:600;line-height:1}
      & div{display:flex;justify-content:center}
      & b{font-weight:600;border-radius:9em;padding:.32em .5em .36em;margin:0 .05em;background:#17161CF0;color:#fff}`,
    render: (p, t) => {const n=p.words.reduce((a,w)=>a+bare(w.text).length,0);return `<div style="font-size:${Math.min(8,66/(n*.54+p.words.length*1.12)).toFixed(2)}cqw">${eachWord(p,t,(w,i,on)=>{const k=q(w,t,.26);return `<b style="${on?'background:#fff;color:#17161C;':''}transform:translateY(${((1-k)*.35).toFixed(2)}em);opacity:${(.55+.45*k).toFixed(2)}">${tx(w)}</b>`})}</div>`}}),
  style({id: 'wave-under', font: 'Montserrat', group: {maxWords: 4, maxChars: 20},
    css: `&{${CENTRE};left:11%;font:900 7.8cqw/1.3 Montserrat;letter-spacing:-.04em;color:#fff}
      & span{-webkit-text-stroke:.15em #15131A;paint-order:stroke fill}
      & b{position:relative;display:inline-block;font-weight:900}
      & svg{position:absolute;left:-2%;bottom:-.24em;width:104%;height:.36em;overflow:visible}`,
    render: (p, t) => eachWord(p,t,w=>{const m=w===keyWord(p),k=q(w,t,.45,0);return `<b><span style="opacity:${q(w,t,.16).toFixed(2)}">${tx(w)}</span>${m?`<svg viewBox="0 0 100 12" preserveAspectRatio="none">${['#15131A',"#FF5A7A"].map((c,i)=>`<path d="M1 7Q9 0 17 6T33 6T49 6T65 6T81 6T99 5" fill="none" stroke="${c}" stroke-width="${i?'.12em':'.26em'}" vector-effect="non-scaling-stroke" stroke-linecap="round" pathLength="100" stroke-dasharray="${(k*100).toFixed(1)} 200" opacity="${k>0?1:0}"/>`).join('')}</svg>`:''}</b>`})}),
  style({id: 'circled', font: 'DM Sans', group: {maxWords: 3, maxChars: 18},
    css: `&{${CENTRE};left:12%;font:800 7.7cqw/1.42 "DM Sans";letter-spacing:-.04em;color:#fff}
      & span{-webkit-text-stroke:.13em #15131A;paint-order:stroke fill}
      & b{position:relative;display:inline-block;font-weight:800}
      & b.m{margin:0 .1em}
      & svg{position:absolute;left:-10%;top:-2%;width:120%;height:108%;overflow:visible}`,
    render: (p, t) => eachWord(p,t,w=>{const m=w===keyWord(p),k=q(w,t,.5,0);return `<b${m?' class=m':''}><span style="opacity:${q(w,t,.16).toFixed(2)}">${tx(w)}</span>${m?`<svg viewBox="0 0 100 50" preserveAspectRatio="none">${['#15131A','#FFD93B'].map((c,i)=>`<path d="M70 5C40 -1 4 6 3 26C2 45 38 49 62 47C88 44 99 34 97 22C95 9 66 2 38 5" fill="none" stroke="${c}" stroke-width="${i?'.12em':'.24em'}" vector-effect="non-scaling-stroke" stroke-linecap="round" pathLength="100" stroke-dasharray="${(k*100).toFixed(1)} 200" opacity="${k>0?1:0}"/>`).join('')}</svg>`:''}</b>`})}),
  // ---------- Loud ----------
  style({id: 'outline', font: 'Montserrat', group: {maxWords: 3, maxChars: 16},
    css: `&{${CENTRE};font:900 9cqw/1.1 Montserrat;color:#fff;letter-spacing:-.02em;filter:drop-shadow(0 .5cqw .8cqw rgba(0,0,0,.45))}
      & span{${outline(.16)};display:inline-block}`,
    render: (p, t) => `<div style="font-size:${Math.min(9,57/(long(p)*.76)).toFixed(2)}cqw">${eachWord(p,t,(w,i,on)=>`<span style="color:${on?'#FFE14A':'#fff'};transform:scale(${on?(1+.06*back(clamp((t-w.start)/.16))).toFixed(3):1})">${up(w)}</span>`)}</div>`}),
  style({id: 'key-large', font: 'Anton', fonts: ["Anton", "Inter Tight"], group: {maxWords: 4, maxChars: 26},
    css: `&{${CENTRE};left:11.5%;right:11.5%;color:#fff;white-space:nowrap;filter:drop-shadow(0 .4cqw 1cqw rgba(0,0,0,.5))}
      & .s{font:800 6cqw/1.2 "Inter Tight";${outline(.13)}}
      & .k{display:inline-block;font-family:Anton;line-height:1.12;color:#FFE14A;${outline(.09)}}`,
    render: (p, t) => {const r=keyRows(p),k=q(r.key,t,.38),size=Math.min(14,Math.max(8,(r.after.length?50-letters(r.after)*3.4:62)/(bare(r.key.text).length*.55)));return `${row('s',r.above,t)}<div><span class=k style="font-size:${size.toFixed(2)}cqw;opacity:${clamp(k*1.6).toFixed(3)};transform:translateY(${((1-k)*18).toFixed(1)}%)">${up(r.key)}</span>${r.after.length?` <span class=s>${r.after.map(w=>soft(w,t)).join(' ')}</span>`:''}</div>${row('s',r.below,t)}`}}),
  style({id: 'slab', font: 'Archivo Black', group: {maxWords: 1, maxChars: 20},
    css: `&{${CENTRE};left:11%;right:21%;white-space:nowrap}
      & p{display:inline-block;margin:0;font-family:"Archivo Black";line-height:1;letter-spacing:-.045em;color:#fff;background:#3A2BFF;padding:.2em .28em .24em;overflow:hidden}`,
    render: (p, t) => {const w=p.words[0],k=q(w,t,.24,.06),s=Math.min(14.5,64/(long(p)*.64+.56));return `<p style="font-size:${s.toFixed(2)}cqw;clip-path:inset(${((1-k)*100).toFixed(1)}% 0 0 0)"><span style="display:inline-block;transform:translateY(${((1-q(w,t,.34))*60).toFixed(1)}%)">${tx(w)}</span></p>`}}),
  style({id: 'speed', font: 'League Gothic', group: {maxWords: 2, maxChars: 15},
    css: `&{${CENTRE};left:11%;right:21%;white-space:nowrap}
      & p{display:inline-block;margin:0;transform:skewX(-11deg);background:linear-gradient(90deg,#FF3B1F .5em,#0D0D10 .5em);padding:.06em .4em .1em .8em;font-family:"League Gothic";line-height:1.08;color:#fff;text-transform:uppercase;letter-spacing:.005em}`,
    render: (p, t) => {const n=p.words.reduce((a,w)=>a+bare(w.text).length+1,0);return `<p style="font-size:${Math.min(13.5,60/(n*.38+1)).toFixed(2)}cqw">${eachWord(p,t,(w,i,on)=>{const k=q(w,t,.2);return `<span style="display:inline-block;opacity:${k.toFixed(2)};transform:translateX(${((1-k)*.6).toFixed(2)}em);color:${on?'#FFD23F':'#fff'}">${up(w)}</span>`})}</p>`}}),
  style({id: 'block-letters', font: 'Titan One', group: {maxWords: 2, maxChars: 15},
    css: `&{${CENTRE};left:11%;font-family:"Titan One";line-height:1.16;color:#fff}
      & span{-webkit-text-stroke:.09em #17102E;paint-order:stroke fill}`,
    render: (p, t) => `<div style="font-size:${Math.min(11,60/(long(p)*.66)).toFixed(2)}cqw">${eachWord(p,t,(w,i,on)=>{const k=q(w,t,.26),h=.02+.13*k,c=on?'#C93A00':'#3A2A8C';return `<span style="display:inline-block;opacity:${clamp(k*2).toFixed(2)};color:${on?'#FFB000':'#fff'};transform:translateY(${(.15-h).toFixed(3)}em);text-shadow:${[1,2,3,4,5,6].map(n=>`0 ${(h*n/6).toFixed(3)}em 0 ${c}`).join(',')},0 ${(h+.07).toFixed(2)}em .16em rgba(0,0,0,.5)">${tx(w)}</span>`})}</div>`}),
  style({id: 'burst', font: 'Bangers', group: {maxWords: 1, maxChars: 20},
    css: `&{${CENTRE};left:8%;right:18%;white-space:nowrap}
      & p{position:relative;display:inline-block;margin:0;font-family:Bangers;line-height:1;color:#fff;letter-spacing:.02em;padding:.42em .62em}
      & svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1;overflow:visible}
      & span{position:relative;display:inline-block;-webkit-text-stroke:.12em #15131A;paint-order:stroke fill}`,
    render: (p, t) => {const w=p.words[0],k=q(w,t,.24,.06),n=22,pts=[...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n,r=i%2?.8:1+.06*Math.sin(i*7);return `${(50+50*r*Math.cos(a)).toFixed(1)},${(50+50*r*Math.sin(a)).toFixed(1)}`}).join(' ');return `<p style="font-size:${Math.min(13,66/(long(p)*.47+1.3)).toFixed(2)}cqw;transform:rotate(-3deg)"><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="transform:scale(${(.5+.5*k).toFixed(3)})"><polygon points="${pts}" fill="#FF3B30" stroke="#15131A" stroke-width=".07em" vector-effect="non-scaling-stroke"/></svg><span style="opacity:${clamp(k*2).toFixed(2)};transform:scale(${(.8+.2*k).toFixed(3)})">${up(w)}</span></p>`}}),
  style({id: 'split-cut', font: 'Anton', group: {maxWords: 1, maxChars: 20},
    css: `&{${CENTRE};left:10%;white-space:nowrap}
      & p{position:relative;display:inline-block;margin:0;font-family:Anton;line-height:1.12;color:#fff;text-transform:uppercase}
      & span{display:inline-block;-webkit-text-stroke:.1em #101014;paint-order:stroke fill}
      & p::after{content:attr(data-word);position:absolute;left:0;top:0;color:#FF4B3E;-webkit-text-stroke:.1em #101014;paint-order:stroke fill;clip-path:polygon(-9% 62%,109% 48%,109% 109%,-9% 109%);transform:translateX(var(--x));opacity:var(--o)}`,
    render: (p, t) => {const w=p.words[0],k=q(w,t,.3,.06),d=((1-k)*.7).toFixed(3);return `<p data-word="${tx(w)}" style="--x:${(.05+ +d).toFixed(3)}em;--o:${k.toFixed(2)};font-size:${Math.min(16,60/(long(p)*.5)).toFixed(2)}cqw"><span style="clip-path:polygon(-9% -9%,109% -9%,109% 46%,-9% 60%);transform:translateX(-${d}em);opacity:${k.toFixed(2)}">${tx(w)}</span></p>`}}),
  style({id: 'rubber-stamp', font: 'Stardos Stencil', group: {maxWords: 2, maxChars: 15},
    css: `&{${CENTRE};left:11%;white-space:nowrap}
      & p{display:inline-block;margin:0;font-family:"Stardos Stencil";font-weight:700;line-height:1;text-transform:uppercase;color:#C2201B;background:#FBF3E4;border:.09em solid #C2201B;outline:.09em solid #FBF3E4;box-shadow:inset 0 0 0 .07em #FBF3E4,inset 0 0 0 .1em #C2201B;padding:.3em .45em;border-radius:.12em}`,
    render: (p, t) => {const n=p.words.reduce((a,w)=>a+w.text.length+1,-1),k=clamp((t-p.words[0].start+.06)/.16);return `<p style="font-size:${Math.min(10,62/(n*.68+1)).toFixed(2)}cqw;opacity:${clamp(k*2).toFixed(2)};transform:rotate(-4deg) scale(${(1.35-.35*ease(k)).toFixed(3)})">${eachWord(p,t,w=>`<span style="opacity:${(.22+.78*q(w,t,.12)).toFixed(2)}">${tx(w)}</span>`)}</p>`}}),
  // ---------- Character ----------
  style({id: 'stickers', font: 'Lilita One', group: {maxWords: 3, maxChars: 23},
    css: `&{${CENTRE};left:9%;right:19%;white-space:nowrap;font-family:"Lilita One";line-height:1.1}
      & div{display:flex;justify-content:center}
      & b{font-weight:400;padding:.06em .3em .12em;margin:0 -.04em;border-radius:.3em;border:.08em solid #fff;box-shadow:0 .1em .2em rgba(0,0,0,.3)}`,
    render: (p, t) => {const n=p.words.reduce((a,w)=>a+bare(w.text).length,0),C=[['#5B3DF5','#fff'],['#FF7A2F','#1b1207'],['#12B886','#04150f']],o=p.words[0].text.length;return `<div style="font-size:${Math.min(9.5,67/(n*.5+p.words.length*.86)).toFixed(2)}cqw">${p.words.map((w,i)=>{const k=clamp((t-w.start+.05)/.24),c=C[(i+o)%3];return `<b style="background:${c[0]};color:${c[1]};opacity:${clamp(k*3).toFixed(2)};transform:rotate(${[-3,2,-1.5][i%3]}deg) scale(${(.82+.18*back(k)).toFixed(3)})">${tx(w)}</b>`}).join(' ')}</div>`}}),
  style({id: 'marker-paper', font: 'Permanent Marker', group: {maxWords: 2, maxChars: 15},
    css: `&{${CENTRE};left:12%;right:22%;font:400 8cqw/1.18 "Permanent Marker";color:#16140F}
      & p{display:inline-block;margin:0;background:#FFF6DC;padding:.32em .6em .3em;transform:rotate(-1.6deg);clip-path:polygon(1% 7%,14% 2%,33% 6%,52% 1%,74% 5%,98% 0,100% 42%,98% 93%,79% 97%,58% 93%,37% 100%,16% 95%,2% 99%,0 55%)}
      & b{font-weight:400;color:#C2240F}`,
    render: (p, t) => `<p>${eachWord(p,t,(w)=>{const k=clamp((t-w.start+.05)/.22);return `<span style="-webkit-mask-image:linear-gradient(90deg,#000 ${(k*130-30).toFixed(0)}%,transparent ${(k*130).toFixed(0)}%)">${key(w)?`<b>${tx(w)}</b>`:tx(w)}</span>`})}</p>`}),
  style({id: 'neon', font: 'Outfit', group: {maxWords: 3, maxChars: 17},
    css: `&{bottom:31.5%;left:-20%;right:-20%;padding:13cqw 41cqw 12cqw 32cqw;text-wrap:balance;font:500 9.4cqw/1.12 Outfit;letter-spacing:-.01em;background:radial-gradient(ellipse 43% 50% at 46.5% 50%,rgba(9,5,22,.9),rgba(9,5,22,.72) 55%,transparent)}`,
    render: (p, t) => eachWord(p,t,(w,i,on,said)=>{const a=t-w.start,l=!said?.12:a<.05?.7:a<.09?.3:1,c=on||key(w)?'#FF5FC8':'#6FE8FF';return `<span style="color:${l<.5?'#6b6480':'#fff'};opacity:${l<.2?.5:1};text-shadow:${l<.5?'none':`0 0 .05em #0B0518,0 0 .09em ${c},0 0 .22em ${c},0 0 .6em ${c}`}">${tx(w)}</span>`})}),
  style({id: 'cutouts', font: 'Anton', fonts: ["Anton", "Playfair Display", "Archivo Black", "Special Elite"], group: {maxWords: 2, maxChars: 14},
    css: `&{${CENTRE};left:11%;right:21%;text-wrap:balance}
      & b{display:inline-block;white-space:nowrap;font-weight:400;margin:0 .12em}
      & i{font-style:normal;display:inline-block;line-height:1.05;padding:.05em .1em .08em;margin:0 .01em;box-shadow:0 .05em .12em rgba(0,0,0,.35)}`,
    render: (p, t) => {const F=[['Anton','#F4EFE2','#141414'],["'Playfair Display'",'#141414','#F4EFE2'],["'Archivo Black'",'#D4301B','#fff'],['Anton','#F2C230','#141414'],["'Special Elite'",'#fff','#141414']];return `<div style="font-size:${Math.min(9.5,64/(long(p)*.72)).toFixed(2)}cqw">${eachWord(p,t,(w)=>`<b>${[...up(w)].map((c,i)=>{const f=F[(i*3+w.text.length)%5],k=clamp((t-w.start+.06-i*.018)/.1);return `<i style="font-family:${f[0]};background:${f[1]};color:${f[2]};opacity:${k>0?1:0};transform:rotate(${[-3,2,-1,3,-2][(i*2+1)%5]}deg) translateY(${[0,.04,-.03][i%3]}em) scale(${(1.18-.18*ease(k)).toFixed(3)})">${c}</i>`}).join('')}</b>`)}</div>`}}),
  style({id: 'label-tape', font: 'Share Tech Mono', group: {maxWords: 3, maxChars: 18},
    css: `&{${LEFT};right:19%}
      & b{display:table;font:400 7.4cqw/1 "Share Tech Mono";letter-spacing:.08em;text-transform:uppercase;color:#fff;background:#17845B linear-gradient(#1F9E6E,#17845B 48%,#1A8F63);padding:.26em .4em .28em;margin-bottom:.1em;text-shadow:0 .03em .02em rgba(0,0,0,.45),0 -.02em .02em #ffffff90;box-shadow:0 .08em .16em rgba(0,0,0,.4)}`,
    render: (p, t) => {const m=p.words.length<2?1:Math.ceil(p.words.length/2),R=[p.words.slice(0,m),p.words.slice(m)].filter(r=>r.length);return R.map((r,j)=>{const a=r[0].start,n=r.map(w=>bare(w.text)).join(' ').length,k=r.reduce((v,w)=>v+(bare(w.text).length+1)*clamp((t-w.start+.06)/.2),0)/(n+1);return `<b style="transform:rotate(${j?.8:-.8}deg);clip-path:inset(-20% ${((1-k)*100).toFixed(1)}% -20% 0)">${r.map(tx).join(' ')}</b>`}).join(' ')}}),
  style({id: 'game-dialogue', font: 'Press Start 2P', group: {maxWords: 4, maxChars: 20},
    css: `&{${LEFT};right:22%;font:400 4.7cqw/1.75 "Press Start 2P";color:#fff;--u:.8cqw}
      & div{padding:var(--u);clip-path:polygon(0 calc(var(--u)*2),var(--u) calc(var(--u)*2),var(--u) var(--u),calc(var(--u)*2) var(--u),calc(var(--u)*2) 0,calc(100% - var(--u)*2) 0,calc(100% - var(--u)*2) var(--u),calc(100% - var(--u)) var(--u),calc(100% - var(--u)) calc(var(--u)*2),100% calc(var(--u)*2),100% calc(100% - var(--u)*2),calc(100% - var(--u)) calc(100% - var(--u)*2),calc(100% - var(--u)) calc(100% - var(--u)),calc(100% - var(--u)*2) calc(100% - var(--u)),calc(100% - var(--u)*2) 100%,calc(var(--u)*2) 100%,calc(var(--u)*2) calc(100% - var(--u)),var(--u) calc(100% - var(--u)),var(--u) calc(100% - var(--u)*2),0 calc(100% - var(--u)*2))}
      & .ga{background:#0A0826;width:max-content;max-width:100%;box-sizing:border-box}
      & .gb{background:#fff}
      & .gc{background:#8C86FF}
      & .gd{position:relative;background:#231B8E linear-gradient(#2B22A8 0 34%,#231B8E 34% 67%,#1B1474 67%);padding:.62em 1.5em .5em .7em;text-shadow:.8cqw .8cqw 0 #0A0826}
      & svg{position:absolute;right:.42em;bottom:.42em;width:.75em;height:.45em}`,
    render: (p, t) => {return `<div class=ga><div class=gb><div class=gc><div class=gd>${p.words.map(w=>{const s=bare(w.text),n=Math.ceil(clamp((t-w.start+.05)/Math.max(.08,(w.end-w.start)*.7))*s.length);return `<span${key(w)?' style="color:#FFD93B"':''}>${esc(s.slice(0,n))}</span><span style="opacity:0">${esc(s.slice(n))}</span>`}).join(' ')}<svg viewBox="0 0 5 3" shape-rendering="crispEdges" style="transform:translateY(${Math.floor(t*5)%2?'.8cqw':0})"><path d="M0 0h5v1h-1v1h-1v1h-1v-1h-1v-1h-1z" fill="#FFD93B"/></svg></div></div></div></div>`}}),
  style({id: 'game-blocks', font: 'Press Start 2P', group: {maxWords: 2, maxChars: 15},
    css: `&{${CENTRE};left:9%;right:19%;white-space:nowrap;font-family:"Press Start 2P";line-height:1}
      & div{display:flex;justify-content:center}
      & b{position:relative;font-weight:400;color:#3B1500;padding:.62em .55em .5em .62em;margin:0 .06em;background:#FFB52E;box-shadow:inset .16em .16em 0 #FFE59A,inset -.16em -.16em 0 #C96A0A,0 -.16em 0 #1A0B05,0 .16em 0 #1A0B05,-.16em 0 0 #1A0B05,.16em 0 0 #1A0B05}
      & b.off{background:#7A5A48;color:#E9D9CC;box-shadow:inset .16em .16em 0 #A5836E,inset -.16em -.16em 0 #4C3528,0 -.16em 0 #1A0B05,0 .16em 0 #1A0B05,-.16em 0 0 #1A0B05,.16em 0 0 #1A0B05}
      & svg{position:absolute;left:50%;top:-1.5em;width:1.1em;height:1.1em;margin-left:-.55em}`,
    render: (p, t) => {const n=p.words.reduce((a,w)=>a+bare(w.text).length,0);return `<div style="font-size:${Math.min(6.4,68/(n+p.words.length*1.5)).toFixed(2)}cqw">${p.words.map((w,i)=>{const d=t-w.start+.04,on=d>=0,j=d>0&&d<.24?Math.sin(d/.24*Math.PI):0,c=clamp(d/.5),W=[8,5,2,5][Math.floor(Math.max(0,d)*14)%4];return `<b class="${on?'':'off'}" style="transform:translateY(-${(j*.5).toFixed(2)}em)">${tx(w)}${on&&c<1?`<svg viewBox="0 0 10 10" shape-rendering="crispEdges" style="transform:translateY(-${(Math.sin(c*Math.PI*.6)*.7).toFixed(2)}em);opacity:${c>.85?0:1}"><path d="M${5-W/2} 0h${W}v1h1v8h-1v1h-${W}v-1h-1v-8h1z" fill="#1A0B05"/><path d="M${5-W/2+(W>2?1:0)} 1h${W>2?W-2:W}v1h${W>2?1:0}v6h-${W>2?1:0}v1h-${W>2?W-2:W}v-1h-${W>2?1:0}v-6h${W>2?1:0}z" fill="#FFD93B"/><rect x="${5-W/8}" y="3" width="${W/4}" height="4" fill="#C96A0A"/></svg>`:''}</b>`}).join(' ')}</div>`}}),
  style({id: 'game-level', font: 'Press Start 2P', group: {maxWords: 3, maxChars: 18},
    css: `&{${CENTRE};left:11%;font-family:"Press Start 2P";line-height:1.45;color:#fff}
      & p{margin:0;text-shadow:${[-1,0,1].flatMap(x=>[-1,0,1].map(y=>`${x*.125}em ${y*.125}em 0 #120B2E`)).join(',')},0 .25em 0 #120B2E,.125em .25em 0 #120B2E}
      & i{display:flex;gap:.125em;width:9.5em;margin:.5em auto 0;padding:.125em;background:#120B2E;box-shadow:0 0 0 .125em #fff,0 0 0 .25em #120B2E;font-size:4.6cqw}
      & s{flex:1;height:.62em}`,
    render: (p, t) => {const a=p.words[0].start,e=p.words.at(-1).end,k=Math.ceil(clamp((t-a+.05)/(e-a))*12);return `<p style="font-size:${Math.min(6.6,64/(long(p)+.6)).toFixed(2)}cqw">${eachWord(p,t,(w,i,on)=>{const d=t-w.start+.05,n=Math.floor(clamp(d/.15)*3);return `<span style="display:inline-block;opacity:${d>0?1:0};transform:translateY(${[.5,.25,.125,0][n]}em);color:${on?'#7CFF6B':'#fff'}">${tx(w)}</span>`})}</p><i>${[...Array(12)].map((_,j)=>`<s style="background:${j<k?'linear-gradient(#B9FFA8 0 34%,#4BE33A 34% 70%,#1F9A2B 70%)':'#3A2F66'}"></s>`).join('')}</i>`}}),
  style({id: 'blackboard', font: 'Cabin Sketch', group: {maxWords: 3, maxChars: 18},
    css: `&{${CENTRE};left:11%;font:700 8.6cqw/1.12 "Cabin Sketch";color:#F3F1E7}
      & p{display:inline-block;margin:0;background:#24352D;border:.13em solid #B98A56;border-radius:.12em;padding:.3em .55em .36em;box-shadow:0 .1em .3em rgba(0,0,0,.4)}
      & b{color:#FFE27A;font-weight:700}`,
    render: (p, t) => `<p>${eachWord(p,t,w=>{const k=clamp((t-w.start+.05)/.3);return `<span style="-webkit-mask-image:linear-gradient(100deg,#000 ${(k*140-40).toFixed(0)}%,#0004 ${(k*140).toFixed(0)}%)">${key(w)?`<b>${tx(w)}</b>`:tx(w)}</span>`})}</p>`}),
  style({id: 'iridescent', font: 'Unbounded', group: {maxWords: 2, maxChars: 15},
    css: `&{${CENTRE};left:10%;right:20%;font-family:Unbounded;font-weight:900;line-height:1.16;letter-spacing:-.05em}
      & b{position:relative;display:inline-block;font-weight:900}
      & b::before{content:attr(data-word);position:absolute;left:0;top:0;z-index:-1;-webkit-text-stroke:.3em #14101F;color:#14101F;text-shadow:0 .08em .2em rgba(0,0,0,.5)}
      & u{text-decoration:none;color:transparent;-webkit-background-clip:text;background-size:260% 100%}`,
    render: (p, t) => `<div style="font-size:${Math.min(9,59/(long(p)*.78)).toFixed(2)}cqw">${eachWord(p,t,w=>{const k=q(w,t,.3),x=(t*55)%260;return `<b data-word="${tx(w)}" style="opacity:${k.toFixed(2)};transform:translateY(${((1-k)*.3).toFixed(2)}em)"><u style="background-image:linear-gradient(95deg,#FF7AD9,#FFC24B 25%,#7CFFCB 50%,#6FB6FF 75%,#FF7AD9);background-position:${x.toFixed(0)}% 0">${tx(w)}</u></b>`})}</div>`}),
];
