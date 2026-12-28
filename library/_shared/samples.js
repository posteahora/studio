// What the library's own pages show inside a piece until a video gives it pictures: photographs that fit the piece's sample words
// (library/_shared/sample/photos, free to use, credits beside them) and posts that are already public (library/_shared/sample/posts).
// In a video every picture is the user's; nothing here is ever put into one that was given pictures.
//
// loader.js hands a piece the row found here for it. A theme whose piece says something else has a row of its own: "<theme>:<piece>".
export const photo = name => `/library/_shared/sample/photos/${name}.jpg`;
export const post = name => `/library/_shared/sample/posts/${name}`;

/** Published posts and reels, for every piece that shows somebody's posts. Neighbours differ in colour; the clips are the second and the sixth. */
export const POSTS = ['friday-counts.jpg', 'morning-coffee.mp4', 'viral-reel.jpg', 'your-pose.jpg', 'your-body.jpg', 'open-chest.mp4', 'link-in-bio.jpg', 'six-poses.jpg'].map(post);
/** The same without the clips, for pieces that take pictures only. */
export const STILLS = POSTS.filter(src => src.endsWith('.jpg'));
/** Photographs for a piece whose words ask for nothing in particular. */
export const PHOTOS = ['cafe', 'bread', 'living-room', 'plant', 'old-town', 'bag'].map(photo);

const KITCHENS = 'kitchen kitchen-white dining kitchen-island kitchen-shelves living-room', ROOMS = 'living-room bedroom kitchen-white dining living-room-coral kitchen', CHANGE = 'living-room-before living-room-coral';
const ROWS = {
  // text
  'text/chapter': 'book', 'text/statement': 'plant', 'text/number': 'cafe', 'text/steps': 'book cake cafe', 'text/versus': 'dough bread', 'text/finish': 'flowers',
  'text/recipe': 'berries butter biscuit cake', 'text/book': 'kitchen-shelves', 'text/giveaway': 'cake', 'text/app': 'breakfast dish cafe', 'text/showcase': 'citrus coffee berries herbs',
  'text/crafting': 'berries butter biscuit cake', 'text/passport': 'flat living-room bedroom kitchen-white', 'text/route': 'breakfast museum city', 'text/workout': 'gym', 'text/before-after': CHANGE, 'text/photo-compare': CHANGE,
  // overlays
  'overlays/notification': 'cake', 'overlays/product': 'cup', 'overlays/app-card': 'dish', 'overlays/examples': 'cake bread biscuit',
  // scenes with the person
  'moments/in-panels': 'coffee cafe bread', 'moments/steps-out': 'beach', 'moments/half-and-picture': 'dish', 'moments/place': 'old-town', 'moments/page-turn': 'dough bread cafe', 'moments/gallery': KITCHENS,
  'moments/look-closer': 'kitchen-shelves', 'moments/quote': 'bread', 'moments/before-picture': 'kitchen', 'moments/cover-page': 'market',
  'moments/split': 'dish', 'moments/select': 'gym', 'moments/stream': 'kitchen', 'moments/bag': 'dough butter bread', 'moments/upgrade': CHANGE, 'moments/shelf': KITCHENS,
  // 3D
  'three/flip-cards': 'desk flowers book', 'three/pile': 'dish cake breakfast bread berries biscuit', 'three/phone': 'cafe', 'three/podium': 'cake desk book', 'three/cube': 'cafe dough dish dining',
  'three/orbit-cards': 'cafe flowers bread plant desk cake', 'three/open-book': 'wardrobe market', 'three/surprise': CHANGE, 'three/through-panels': 'beach old-town flowers city market house', 'three/sky-steps': 'market desk cafe',
  'three/prize-block': CHANGE, 'three/claw': 'cake flowers plant cup bag book', 'three/island': 'market kitchen dining', 'three/cabinet': 'cake', 'three/gate': 'dough', 'three/chest': 'cafe', 'three/cartridge': 'book',
  'modern:overlays/photo': 'house', 'modern:overlays/photo-ribbon': ROOMS, 'modern:overlays/then-now': CHANGE, 'modern:overlays/open-box': 'cup',
  // the theme "nordic" speaks of rooms and of a cafe
  'nordic:overlays/clip-views': 'bread', 'nordic:overlays/then-now': CHANGE, 'nordic:overlays/client-card': 'coffee', 'nordic:overlays/product': 'coffee', 'nordic:overlays/examples': 'living-room bedroom dining kitchen-white',
  'nordic:text/photo-steps': 'coffee cafe bread', 'nordic:text/running-word': 'coffee', 'nordic:text/two-photos': CHANGE, 'nordic:text/spoken-quote': 'cafe', 'nordic:text/before-after': CHANGE, 'nordic:text/window-word': 'coffee cafe',
  'nordic:text/date': 'flowers', 'nordic:text/picture-word': 'coffee', 'nordic:text/number-window': 'living-room', 'nordic:text/window-list': 'living-room',
  'nordic:d3/growth-steps': 'bread', 'nordic:d3/saving': 'desk', 'nordic:d3/hundred': 'cafe', 'nordic:d3/filled-window': 'cafe', 'nordic:d3/funnel-windows': 'bedroom living-room living-room-coral', 'nordic:d3/photo-columns': 'dish cafe living-room', 'nordic:d3/area': 'living-room',
  'nordic:three/shelves': 'cup jug bag plant book flowers', 'nordic:three/mobile': 'cup plant flowers jug', 'nordic:three/path': 'book desk dough bread', 'nordic:three/ring-around': ROOMS, 'nordic:three/plan-room': ROOMS, 'nordic:three/opening': 'city',
  'nordic:three/rope': 'kitchen bedroom dining living-room kitchen-white living-room-coral house', 'nordic:three/tiles': ROOMS, 'nordic:three/slats': CHANGE, 'nordic:three/gallery': ROOMS, 'nordic:three/doors': 'cafe', 'nordic:three/box': 'bread',
  'nordic:three/window-wall': ROOMS, 'nordic:three/cube-steps': 'desk kitchen-shelves living-room bedroom', 'nordic:three/deep-windows': ROOMS, 'nordic:three/two-sides': CHANGE, 'nordic:three/pile': ROOMS,
  'nordic:moments/halves': 'desk', 'nordic:moments/glass-offer': 'breakfast', 'nordic:moments/years': 'bedroom kitchen-white cafe', 'nordic:moments/phone-view': 'cafe', 'nordic:moments/build-room': 'living-room', 'nordic:moments/glass-product': 'bread',
  'nordic:moments/glass-gallery': 'living-room bedroom dining', 'nordic:moments/page': 'living-room bedroom kitchen-white', 'nordic:moments/glass-behind': 'breakfast', 'nordic:moments/swap-size': 'living-room', 'nordic:moments/glass-three': ROOMS,
  'nordic:moments/scale': 'house', 'nordic:moments/one-of-many': ROOMS, 'nordic:moments/elsewhere': 'living-room desk city',
};
/** Pieces that show posts, not photographs: their words speak of videos. The last two stand on signs of their own until they get pictures. */
const FEEDS = {'posteahora-launch:overlays/examples': STILLS, 'posteahora-launch:overlays/before-after': ['/library/_shared/sample/presenter-1.jpg', post('viral-reel.jpg')], 'inked:three/pile': POSTS, 'manga:three/pile': POSTS, 'nordic:three/phones': POSTS,
  'modern:overlays/card-ring': [], 'modern:overlays/icon-orbit': []};

/** The sample pictures of a piece ("text/recipe") in a theme, as addresses. */
export const samplesFor = (theme, id) => FEEDS[`${theme}:${id}`] ?? (ROWS[`${theme}:${id}`] ?? ROWS[id])?.split(' ').map(photo) ?? (theme === 'posteahora-launch' ? STILLS : PHOTOS);

const page = name => `/library/_shared/sample/pages/${name}.jpg`;
const named = (names, words) => names.split(' ').map((name, i) => ({src: photo(name), label: words[i]}));
/** Shared pieces that are an empty window until they are given a file: what stands in them on the library's own pages. */
const PROPS = {
  'overlays/picture': {src: photo('old-town')}, 'overlays/picture-pop': {src: photo('cake')}, 'overlays/media-clip': {src: post('morning-coffee.mp4'), from: .7, loop: true},
  'overlays/source-clip': {src: page('article'), y: 1060}, 'overlays/screen-pan': {src: page('site'), url: 'bakery.example'},
  'overlays/file-drop': {files: ['dough', 'bread', 'cafe', 'cake', 'coffee'].map(name => ({src: photo(name), name: `${name}.mp4`}))},
  'overlays/contact-sheet': {items: named('dough bread cafe cake coffee berries butter biscuit breakfast dish citrus herbs', [])},
  'overlays/film-strip': {items: named('dough bread cafe cake coffee biscuit breakfast', [])},
  'overlays/polaroid-pile': {items: named('beach old-town market cafe', ['Beach', 'Old town', 'Market', 'Cafe'])},
  'overlays/clip-cards': {cols: 1, rows: 1, frames: 1, clips: [STILLS[0], STILLS[1], STILLS[3]].map((src, i) => ({src, x: [70, 390, 710][i], y: [1040, 1120, 1040][i], width: 300, at: .15 + i * .25, tilt: [-4, 0, 4][i]}))},
  'overlays/graphic-wall': {images: STILLS, label: 'POSTS THIS YEAR', value: 240}, 'overlays/graphic-fly': {images: STILLS},
};
/** The sample props of a piece. Only for a page that shows the piece itself: a video tells its pieces how long they live (`life`) and gets none. */
export const propsFor = (id, props) => (props && 'life' in props ? undefined : PROPS[id]);
