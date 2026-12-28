// A discount and its code between two rules. A full screen.
// Props: value (the discount), label (on what), code, note (until when). times: the discount, then the code.
import {coupon} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.8, says: true, live: true};
export const {defaults} = coupon;
export const mount = make(coupon);
