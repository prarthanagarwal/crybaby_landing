// Dewy as SVG text. Copied from the app: components/daylight/dewyArt.ts
export const DEWY = {
  book: '#7CC4EA', shade: '#5DB1DF', spine: '#2F97C9', back: '#2583B2', light: '#B5E1F6', page: '#FBFEFF',
  pageLine: '#C3D9E4', ink: '#0B2733', red: '#FF5645', green: '#43C46B', tear: '#E6F5FD', mouth: '#8E1F2B',
  tongue: '#FF7E86', blush: '#F48F98', water: '#D9F0FB',
} as const;

export const DEWY_LIMB = '#1B4F63';
export type DewyState = 'wait' | 'soak' | 'dry' | 'proud' | 'worry' | 'calm' | 'sleep';

const line = (d: string, color: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

const EYES = {
  open: (x: number) => `<ellipse class="blink" cx="${x}" cy="170" rx="8" ry="10.500" fill="${DEWY.ink}"/><circle cx="${x + 3}" cy="166" r="3" fill="#fff"/>`,
  arc: (x: number) => line(`M${x - 15} 174q15-15 30 0`, DEWY.ink, 6.5),
  sleep: (x: number) => line(`M${x - 14} 168q14 12 28 0`, DEWY.ink, 6),
};
const MOUTHS = {
  small: line('M175 203q9 5 18 0', DEWY.ink, 5.5),
  puff: line('M172 206q6-7 12 0t12 0', DEWY.ink, 5.5),
  calm: line('M172 202q12 9 24 0', DEWY.ink, 5.5),
  smile: line('M164 198Q184 218 204 198', DEWY.ink, 6),
  wobble: line('M162 208q7-9 14 0t14 0t14 0', DEWY.ink, 5.5),
  grin: `<path d="M158 196Q184 202 210 196Q206 226 184 226T158 196z" fill="${DEWY.mouth}"/><path d="M170 218Q184 208 198 218Q192 226 184 226T170 218z" fill="${DEWY.tongue}"/>`,
};
/** Left and right arm, as the four points of one curve each, so poses can blend into one another. */
export const ARMS = {
  rest: [[74, 216, 48, 224, 46, 246, 60, 262], [268, 216, 294, 224, 296, 246, 282, 262]],
  hug: [[66, 226, 76, 262, 118, 266, 146, 250], [270, 226, 266, 262, 238, 266, 214, 250]],
  cheer: [[70, 190, 44, 186, 32, 164, 30, 142], [268, 190, 294, 186, 306, 164, 308, 142]],
  wave: [[74, 216, 48, 224, 46, 246, 60, 262], [268, 208, 298, 200, 308, 170, 302, 142]],
  hold: [[68, 226, 82, 268, 130, 270, 158, 256], [270, 226, 262, 268, 232, 270, 208, 256]],
  chin: [[74, 222, 50, 232, 56, 252, 78, 252], [270, 226, 284, 268, 236, 268, 214, 234]],
};

interface Face { eyes: keyof typeof EYES; mouth: keyof typeof MOUTHS; arms: keyof typeof ARMS; sad?: boolean; blush?: boolean; drips?: boolean }
const FACES = {
  wait: { eyes: 'open', mouth: 'small', arms: 'rest' },
  soak: { eyes: 'arc', mouth: 'puff', arms: 'hug', sad: true, blush: true, drips: true },
  dry: { eyes: 'arc', mouth: 'grin', arms: 'wave', blush: true },
  proud: { eyes: 'arc', mouth: 'smile', arms: 'hold', blush: true },
  worry: { eyes: 'open', mouth: 'wobble', arms: 'chin', sad: true },
  calm: { eyes: 'sleep', mouth: 'calm', arms: 'rest', blush: true },
  sleep: { eyes: 'sleep', mouth: 'small', arms: 'hug' },
} satisfies Record<DewyState, Face>;

export const DEWY_VIEWBOX = '14 6 312 322';
export const BOOK_CLIP = 'M100 82H262a10 10 0 0 1 10 10V274a10 10 0 0 1-10 10H100z';
export const legs = (limb: string) => line('M146 278V308q0 9-9 9h-11', limb, 13) + line('M222 278V308q0 9 9 9h11', limb, 13);

/** Everything that never moves: covers, pages, ribbons and the spine. */
export const BODY = `<path d="M84 46H258a9 9 0 0 1 9 9V270H60V70a24 24 0 0 1 24-24z" fill="${DEWY.back}"/>
<path d="M88 55H258V88H88a16.500 16.500 0 0 1 0-33z" fill="${DEWY.page}"/>${line('M88 64H258M84 72H258', DEWY.pageLine, 2.5)}
<path d="M118 74V20l11 9 11-9V74z" fill="${DEWY.red}"/><path d="M186 76V38l9 7 9-7V76z" fill="${DEWY.green}"/>
<path d="M60 70C62 80 70 82 88 82H104V284H78a18 18 0 0 1-18-18z" fill="${DEWY.spine}"/>
<path d="${BOOK_CLIP}" fill="${DEWY.book}"/><path d="M272 128V274a10 10 0 0 1-10 10H138z" fill="${DEWY.shade}"/><path d="M100 82H262a10 10 0 0 1 8 5H100z" fill="${DEWY.light}"/>`;


/** Cheeks, eyes, brows, mouth and drips. */
export const faceOf = (state: DewyState): string => {
  const face: Face = FACES[state];
  const cheek = (x: number) => `<ellipse cx="${x}" cy="196" rx="13" ry="8" fill="${DEWY.blush}" fill-opacity=".6"/>`;
  return `${face.blush ? cheek(126) + cheek(244) : ''}${EYES[face.eyes](148)}${EYES[face.eyes](220)}${face.sad ? line('M130 148Q142 134 160 135', DEWY.ink, 6.5) + line('M238 148Q226 134 208 135', DEWY.ink, 6.5) : ''}${MOUTHS[face.mouth]}`;
};

export const armsOf = (state: DewyState, limb: string): string =>
  ARMS[FACES[state].arms].map(([x, y, a, b, c, d, hx, hy]) => `${line(`M${x} ${y}C${a} ${b} ${c} ${d} ${hx} ${hy}`, limb, 13)}<circle cx="${hx}" cy="${hy}" r="11" fill="${limb}"/>`).join('');
