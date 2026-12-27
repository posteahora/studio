// What the kits of the themes share about a storyboard's props: its words, made safe to draw, and a drawing's own clock, which
// waits for the words the person says ("times"). (library/themes/posteahora-launch and library/themes/nordic draw with it.)
import {clamp, plain} from '/library/_shared/common/moments/pieces/_kit.js';

/** Words of a storyboard for the drawings: every string plain and short, every list as long as the piece's own. */
export function wordsOf(defaults, props) {
  const out = {};
  for (const [key, sample] of Object.entries(defaults)) {
    const given = props?.[key];
    if (Array.isArray(sample)) out[key] = Array.isArray(given) && given.length ? sample.map((_, i) => plain(given[i], 40)) : sample;
    else if (typeof sample === 'number') out[key] = (typeof given === 'number' || typeof given === 'string') && given !== '' && Number.isFinite(Number(given)) ? Number(given) : sample;
    else out[key] = given === undefined || given === null ? sample : plain(given, 60);
  }
  return out;
}

/** The drawing's own second at `t`: it runs at its own speed and waits before each beat until its word is said (`times`); a word said early hurries it. */
export function waited(beats, times, life) {
  const stops = [[0, 0]];
  beats.forEach((beat, i) => { if (Number.isFinite(times[i])) stops.push([clamp(times[i], stops.at(-1)[0], life), beat]); });
  return t => {
    const i = Math.max(0, stops.findLastIndex(([when]) => t >= when)), [when, from] = stops[i], next = stops[i + 1];
    if (!next) return from + t - when;
    const room = next[0] - when, gap = next[1] - from;
    return room < gap ? from + (t - when) / room * gap : Math.min(next[1], from + t - when);
  };
}
