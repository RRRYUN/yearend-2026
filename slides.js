/* 발표 순서. 숫자 = 사진 번호(소스/media.json 순서, 날짜순)
   type: cover·index·wall·mid·chap·acc·hero·full·split·fit2·center·collage·trio·steps·sad·ld·event·music·goals·man·picks·letter·end·amen
   chap: ps = 장 표지에 흩어 놓는 사진, k = 클릭하면 화면 가득 커지는 사진(ps 안 순서)
   collage: 같은 날 사진을 자르지 않고 한 장에(seq: true 면 클릭마다 한 장씩)
   sound: true = 소리 나는 영상
   cap: 사진 위에 넣을 글(받으면 여기에) */
window.SLIDES = [
  { type: 'cover' },
  { type: 'index' },
  { type: 'wall', t: '2026 리마인드', sub: '01' },

  /* ---------- 상반기 ---------- */
  { type: 'mid', t: '상반기', sub: 'JAN — JUN', sc: 'First half' },
  { type: 'chap', t: '마지막 학기..', sc: 'Last semester', sub: '2026. 01 — 06', ps: [40, 44, 41, 46, 47], k: 2 },
  { type: 'fit2', ns: [40, 41] },
  { type: 'split', ns: [44, 47] },
  { type: 'split', ns: [45, 46], w: [2, 3] },
  { type: 'center', n: 8 },
  { type: 'chap', t: '연애', sc: 'Love', sub: '2026. 01 — 06', ps: [27, 11, 168, 29, 35], k: 2, dday: '🩷 675일' },
  { type: 'split', ns: [5, 11] },
  { type: 'fit2', ns: [10, 18] },
  { type: 'split', ns: [27, 28, 29] },
  { type: 'split', ns: [33, 35] },
  { type: 'full', n: 36 },
  { type: 'sad', n: 37 },
  { type: 'ld', ns: [48, 49] },

  /* ---------- 하반기 ---------- */
  { type: 'mid', t: '하반기', sub: 'JUL — DEC', sc: 'Second half' },
  { type: 'route' },
  { type: 'acc', t: '여행', sub: 'SUMMER 2026', items: [
    { n: 61, t: 'Vietnam', sub: '07. 02 — 07. 08' },
    { n: 72, t: 'Switzerland', sub: '07. 09 — 09. 03' },
    { n: 119, t: 'Malta', sub: '08. 07 — 08. 11' },
    { n: 170, t: 'Greece', sub: '08. 26 — 08. 31' },
  ] },

  /* 베트남 */
  { type: 'hero', n: 52, t: 'Vietnam', sub: '2026. 07. 02 — 07. 08' },
  { type: 'collage', ns: [50, 51, 53, 54] },
  { type: 'full', n: 55, pos: '50% 20%', tr: 'z' },
  { type: 'full', n: 57, sound: true },
  { type: 'collage', ns: [56, 58, 59, 60], seq: true, z: { 58: '50% 38% 1.8' } },
  { type: 'center', n: 249, sound: true },
  { type: 'collage', ns: [61, 62, 63] },
  { type: 'collage', ns: [64, 65, 66] },
  { type: 'fit2', ns: [67, 68] },

  /* 스위스(취리히까지 한 번에) */
  { type: 'hero', n: 72, t: 'Switzerland', sub: '2026. 07. 09 — 09. 03', pos: '50% 72%' },
  { type: 'split', ns: [69, 71] },
  { type: 'full', n: 75 },
  { type: 'split', ns: [76, 77] },
  { type: 'full', n: 83 },
  { type: 'full', n: 85 },
  { type: 'fit2', ns: [87, 88] },
  { type: 'full', n: 93 },
  { type: 'split', ns: [96, 97] },
  { type: 'full', n: 98 },
  { type: 'center', n: 104 },
  { type: 'full', n: 107 },
  { type: 'split', ns: [108, 112] },
  { type: 'full', n: 110 },
  { type: 'full', n: 116 },
  { type: 'split', ns: [138, 139, 143] },
  { type: 'split', ns: [140, 142, 144] },
  { type: 'fit2', ns: [147, 146] },
  { type: 'full', n: 149 },
  { type: 'collage', ns: [176, 178, 181, 182] },

  /* 몰타 */
  { type: 'say', t: 'Do you have a dream destination?' },
  { type: 'pic', src: 'media/x/lecture.webp', w: 1000, h: 662 },
  { type: 'hero', n: 123, t: 'Malta', sub: '2026. 08. 07 — 08. 11' },
  { type: 'where' },
  { type: 'center', n: 120, tr: 'u' },
  { type: 'center', n: 118, tr: 'r' },
  { type: 'center', n: 119, tr: 'c' },
  { type: 'center', n: 121, tr: 'r' },
  { type: 'collage', ns: [122, 125, 126], seq: true },
  { type: 'collage', ns: [127, 128, 129, 130] },
  { type: 'full', n: 132 },

  /* 그리스 */
  { type: 'hero', n: 170, t: 'Greece', sub: '2026. 08. 26 — 08. 31', script: 'Santorini' },
  { type: 'fit2', ns: [151, 152] },
  { type: 'collage', ns: [153, 154, 155, 156] },
  { type: 'collage', ns: [157, 159, 160], seq: true },
  { type: 'collage', ns: [161, 162, 163, 164] },
  { type: 'collage', ns: [165, 166, 169] },
  { type: 'collage', ns: [171, 173, 174, 175] },
  { type: 'collage', ns: [188, 189, 190, 191, 192, 193] },

  /* 우정 */
  { type: 'chap', t: '우정', sc: 'Friends', ps: [22, 184, 183, 239], k: 2 },
  { type: 'full', n: 184 },
  { type: 'full', n: 22 },
  { type: 'full', n: 239 },

  /* 취미 */
  { type: 'chap', t: '취미', sc: 'Cook & Bake', sub: '요리 · 베이킹', ps: [17, 196, 208, 207, 4], k: 2 },
  { type: 'full', n: 4 },
  { type: 'split', ns: [23, 25] },
  { type: 'split', ns: [31, 90], w: [2, 3] },
  { type: 'steps', sc: 'Matcha Basque', ns: [194, 195, 196, 199, 200] },
  { type: 'collage', ns: [197, 207, 209] },

  /* ---------- 졸업전시(하반기: 전시) ---------- */
  { type: 'chap', t: '졸업전시', sc: 'Graduation', sub: '2026. 11 — 12', ps: [210, 224, 219, 241, 213], k: 2 },
  { type: 'split', ns: [211, 213] },
  { type: 'full', n: 212 },
  { type: 'fit2', ns: [216, 217] },
  { type: 'full', n: 218 },
  { type: 'hero', n: 219, t: 'Be(com)ing', sub: '2026. 12. 03 — 12. 18' },
  { type: 'split', ns: [226, 222] },
  { type: 'full', n: 223 },
  { type: 'full', n: 224 },
  { type: 'split', ns: [225, 230] },
  { type: 'split', ns: [234, 235] },
  { type: 'full', n: 241 },
  { type: 'fit2', ns: [242, 243] },
  { type: 'full', n: 244 },
  { type: 'trio', ns: [250, 251, 252] },   /* 12-11 311 친구들(점심 → 전시) */
  { type: 'split', ns: [221, 245] },
  { type: 'center', n: 186 },

  /* ---------- 01 리마인드: 제일 큰 사건 ---------- */
  { type: 'event', t: '제일 큰 사건..', big: '졸업전시ㅜ', stats: [['밤샘', 29, '회'], ['커피', 312379, '잔'], ['수명', -12, '년']] },
  { type: 'amen' },

  /* ---------- 02 ~ 06 ---------- */
  { type: 'music' },
  { type: 'goals' },
  { type: 'man' },
  { type: 'picks', n: 65, xs: [['media/x/pick_sit.webp', 1920, 1440], ['media/x/pick_temu.webp', 1206, 2622]] },
  { type: 'letter', n: 239 },
  { type: 'end' },
];
