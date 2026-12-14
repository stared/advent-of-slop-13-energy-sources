// Symbols share a 48-unit drawing space and inherit the stroke of the food art.
const bolt = '<path fill="#ffd253" d="M3 -21L-15 3H-3L-6 21L15 -5H3Z"/>'
const flame = '<path fill="#ed854f" d="M-5 -21Q-2 -12 -13 -1C-27 21 14 31 16 6Q17 -4 9 -10L7 -2Q7 -14 -5 -21Z"/><path fill="#ffda75" d="M-1 0Q-16 15 0 19Q12 16 -1 0Z"/>'
const heat = '<path stroke="#b65532" stroke-width="4" d="M-12 13C-23 2 -4 -2 -13 -15M0 16C-11 5 9 -5 0 -18M12 13C1 2 21 -2 12 -15"/>'
const leaf = '<path fill="#91b660" d="M-14 15Q-27 -12 18 -19Q23 19 -14 15Z"/><path d="M-20 21L10 -10 M-8 9V-3 M0 1H11"/>'
const sack = '<path fill="#ebc08a" d="M-8 -20L-5 -12C-25 9 -18 20 -15 20H15Q23 12 5 -12L9 -20Z"/><path d="M-8 -12H8"/>'
export const symbols:Record<string,string>={
 'Natural gas':flame,
 Petroleum:'<path fill="#594f48" d="M0 -22C-6 -11 -17 -2 -15 7C-11 26 14 23 15 7Q16 -3 0 -22Z"/><path stroke="#fff4dd" stroke-width="3" d="M-8 1Q-11 10 -3 13"/>',
 Coal:'<path fill="#656373" d="M-21 7L-12 -10L3 -15L18 -5L22 11L4 18L-15 16Z"/><path d="M-12 -10L-1 0L18 -5M-1 0L4 18"/><path stroke="#ece5dd" d="M-12 -4L-16 5"/>',
 Nuclear:'<g stroke="#644e82" stroke-width="3">'+[0,60,120].map(a=>`<ellipse rx="21" ry="8" transform="rotate(${a})"/>`).join('')+'</g><circle r="5" fill="#be9cda"/>',
 'Solar panels':'<path fill="#648baa" d="M-15 -16H15L22 11H-22Z"/><path stroke="#fff9dc" d="M-5 -14L-7 9M5 -14L7 9M-16 -4H16M-18 3H18"/><path d="M0 12V19M-11 20H11"/>',
 Hydro:'<path fill="#7ebdd8" d="M-21 8Q-12 7 -8 -6Q0 -21 16 -9Q3 -10 8 1Q12 9 21 8V16H-21Z"/><path d="M-11 10Q-4 4 1 -3"/>',
 Wind:'<path fill="#66b6ac" d="M-2 -3L-6 -19L-2 -24L3 -6L19 -3L22 2L1 0L-10 14L-16 13Z"/><circle cy="-3" r="3" fill="#fff"/><path d="M0 1V21M-7 21H7"/>',
 'Other renewables':leaf,
 Other:'<g fill="#978a74"><circle cx="-15" r="5"/><circle r="5"/><circle cx="15" r="5"/></g>',
 fertilizer:sack+'<g transform="translate(0 5) scale(.5)">'+leaf+'</g>',
 diesel:'<path fill="#d39959" d="M-17 19V-10L-9 -18H12V-9L17 -5V19Z"/><path d="M-5 -11H7M-9 0L9 13M9 0L-9 13M-18 -14L-12 -20" stroke-width="3"/>',
 feed:sack+'<path d="M0 -5V16M-6 -3L0 3L6 -3M-6 4L0 10L6 4"/>',
 heat,
 farm:'<path fill="#80ae89" d="M-19 7V-7H-4V-17H10L14 -2H20V11H-18Z"/><path d="M-13 -7V-16H-17M-4 -5H11"/><circle cx="-12" cy="10" r="10" fill="#675e53"/><circle cx="14" cy="12" r="7" fill="#675e53"/><circle cx="-12" cy="10" r="4" fill="#fff5ce"/>',
 generator:'<path fill="#87b8bc" d="M-19 20V-4L-6 -12V-4L6 -12V-4H18V20Z"/><path fill="#c38e68" d="M9 -4L11 -21H17L19 -4Z"/><g transform="translate(0 8) scale(.46)">'+bolt+'</g>',
 stored:leaf,
 electricity:bolt,
 escape:'<path stroke="#ba7716" stroke-width="3" d="M-17 16L-17 -12M-22 -6L-17 -13L-12 -6M-4 16L6 -18M-2 -13L6 -18L9 -10M7 17L21 -4M13 -2L21 -4L22 5"/>',
 losses:'<path fill="#bd865e" d="M-20 17Q-24 8 -14 7Q-17 -3 -7 -3Q2 -6 -3 -12Q11 -10 10 -2Q18 -2 16 8Q25 8 20 17Z"/><path d="M-14 7H-2M-7 -3H3"/><g transform="translate(10 -14) scale(.48)">'+heat+'</g>',
}
