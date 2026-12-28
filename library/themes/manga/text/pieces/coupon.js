// A discount as a ticket that is cut off. A full screen.
// Props: value (the discount), label (on what), code, note (until when). times: the discount, then the code.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/coupon.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/coupon.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.8, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
