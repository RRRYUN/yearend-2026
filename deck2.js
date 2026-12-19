/* 2026 연말정산 — 클릭 한 번 = 한 단계 */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $('#stage');
const ID = n => window.ORDER[n];
const M = id => window.MEDIA[id] || {};
const AR = n => { const m = M(ID(n)); return m.w / m.h; };

function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1080); stage.style.transform = `translate(-50%,-50%) scale(${s})`; }
addEventListener('resize', fit); fit();

/* ---------- 조각 ---------- */
const im = (n, pos, snd, st) => `<div class="im" data-n="${n}"${pos ? ` data-pos="${pos}"` : ''}${snd ? ' data-sound="1"' : ''}${st ? ` style="${st}"` : ''}></div>`;
const zst = z => { if (!z) return ''; const [x, y, k] = z.split(' '); return `transform:scale(${k});transform-origin:${x} ${y}`; };
const xim = src => `<div class="im"><img src="${src}" alt="" decoding="async"></div>`;   // 사진 번호 없는 그림(짤·QR)
const rv = (html, d = .3, cls = '', at) => `<div class="rv ${cls}" style="--d:${d}s"${at != null ? ` data-at="${at}"` : ''}><span>${html}</span></div>`;
const fd = (html, d = .35, cls = '', at, style = '') => `<div class="fd ${cls}" style="--d:${d}s;${style}"${at != null ? ` data-at="${at}"` : ''}>${html}</div>`;
const ws = (t, size, d = .6, style = '', cls = '') => `<div class="ws sc ${cls}" style="font-size:${Math.round(size * .4)}px;--d:${d}s;${style.replace(/margin[^;]*;?/g, '')}">(${t})</div>`;
const lt = (t, d = .5, cls = '', style = '') => `<div class="lt ${cls}" style="--d:${d}s;${style}">${[...t].map((c, i) => `<span class="ch" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</div>`;
const cap = s => s.cap ? `<div class="scrim"></div><div class="cap">${rv(s.cap, .55)}</div>` : '';
const head = (no, t, size = 100) => `<div class="qh">${rv(`<div class="num">${no}</div>`, .3)}${rv(`<div class="kr" style="font-size:${size}px;line-height:1.06">${t}</div>`, .42)}</div>`;

const WALL = (() => { const seen = new Set(); const out = [];
  window.ORDER.forEach(id => { const k = id.replace(/_2$|b$/, ''); if (seen.has(k)) return; seen.add(k); out.push(id); });
  return out.slice(0, 240); })();

/* 같은 날 사진: 자르지 않고 줄 맞춤(가로 폭을 꽉 채우는 줄 나누기 중 가장 크게 보이는 것) */
function rows(ars, W, Hm, g, maxRows = 3) {
  const n = ars.length; let best = null;
  for (let mask = 0; mask < (1 << (n - 1)); mask++) {
    const rs = []; let r = [0];
    for (let i = 1; i < n; i++) { if (mask & (1 << (i - 1))) { rs.push(r); r = [i]; } else r.push(i); }
    rs.push(r); if (rs.length > maxRows) continue;
    const hs = rs.map(r => (W - g * (r.length - 1)) / r.reduce((a, i) => a + ars[i], 0));
    const T = hs.reduce((a, b) => a + b, 0) + g * (rs.length - 1);
    const sc = Math.min(1, Hm / T);
    const bal = Math.max(...hs) / Math.min(...hs);
    const score = W * T * sc * sc / (bal > 2.2 ? 2.5 : bal > 1.6 ? 1.3 : 1);
    if (!best || score > best.score) best = { rs, hs, T, sc, score };
  }
  const { rs, hs, sc } = best; const out = [];
  const tot = hs.reduce((a, b) => a + b * sc, 0) + g * (rs.length - 1);
  let y = (1080 - tot) / 2;
  rs.forEach((r, ri) => {
    const h = hs[ri] * sc; const rw = r.reduce((a, i) => a + ars[i] * h, 0) + g * (r.length - 1);
    let x = (1920 - rw) / 2;
    r.forEach(i => { const w = ars[i] * h; out[i] = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) }; x += w + g; });
    y += h + g;
  });
  return out;
}
const pile = (b, i) => `--dx:${Math.round(960 - b.x - b.w / 2)}px;--dy:${Math.round(540 - b.y - b.h / 2)}px;--r:${(((i * 37) % 11) - 5) * 1.2}deg;--i:${i}`;

/* 02 노래(3위 → 1위) */
const SONGS = [
  { k: 'sunny', r: 3, t: 'Sunny Isles', a: 'Daniel Seavey', c: 27, p: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2a/07/af/2a07af89-533c-c522-d5ed-29d0e7c2a948/mzaf_6507132178408605401.plus.aac.p.m4a', art: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/43/74/37/4374374d-0c71-1653-8456-9cc856a8acbf/075679624864.jpg/1000x1000bb.jpg' },
  { k: 'lessthan', r: 2, t: 'Less than a Lover', a: 'JENNIE', c: 31, p: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e9/53/b8/e953b8de-e72a-d2f9-b416-c4c4d1281134/mzaf_14344586424514115122.plus.aac.p.m4a', art: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8d/ac/90/8dac9090-2a14-20d9-ed97-6a35ad299beb/196874620281.jpg/1000x1000bb.jpg' },
  { k: 'roses', r: 1, t: 'Roses', a: 'The Chainsmokers', c: 35, p: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/53/55/a3/5355a39b-3de3-7f8c-a78b-108a9e5322c6/mzaf_1619770748986638926.plus.aac.p.m4a', art: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5e/5c/ea/5e5cead2-a482-48ef-8134-f725c2b49202/mzm.lydeceiv.jpg/1000x1000bb.jpg' },
];
const artImg = s => `<img src="${s.art}" alt="" onerror="this.onerror=null;this.src='media/music/${s.k}.jpg'">`;

const B = {
  cover: () => ({ steps: 1, tr: 'f', html: `
    <div class="cv-frame fd" style="--d:.1s"></div><div class="cv-shade"></div>
    ${fd('<span class="cv-d">2026. 12. 19</span>', .2, 'num cv-top')}
    <div class="sw sw-top"><div class="swl">${rv('Year in', .35)}${rv('Review', .42)}</div><div class="swl">${rv('2026', .5)}${rv('(311)', .58)}</div></div>
    <div class="cv-foot">${fd('<span class="kr" style="font-size:44px">최혜윤</span>', .7)}${fd('<span class="swm">Year-end party<br>The fourth</span>', .8)}</div>` }),

  index: () => {
    const rows = [
      ['01', '2026 리마인드', '가장 큰 사건 &nbsp;·&nbsp; 잃은 것 / 얻은 것 &nbsp;·&nbsp; 올해의 나를 한 문장으로 표현 &nbsp;·&nbsp; 변화한 나 &nbsp;·&nbsp; 올해 가장 큰 깨달음 한 문장'],
      ['02', '올해 가장 많이 들은 음악'], ['03', '2027 목표 &amp; 원하는 나의 모습'], ['04', '내 남자의 조건'], ['05', '올해의 추천템'], ['06', 'To. 311에게'],
    ];
    return { tr: 'f', html: `
      <div class="toc2">${rows.map((r, i) => `<div class="fd r" style="--d:${.2 + i * .07}s"><div><div class="t">${r[1]}</div>${r[2] ? `<div class="s">${r[2]}</div>` : ''}</div><div class="n">(${r[0]})</div></div>`).join('')}</div>
      <div class="cv-foot">${fd('<span class="swm">Table<br>of contents</span>', .6)}${fd('<span class="swm" style="text-align:right">2026<br>Year in review</span>', .7)}</div>` };
  },

  wall: s => ({ steps: 1, tr: 'f', html: `
    <div class="wall dimmed">${WALL.map((id, i) => `<img src="media/sq/${id}.jpg" alt="" style="transition-delay:${((i % 20) + Math.floor(i / 20)) * 26}ms">`).join('')}</div>
    <div class="mid wall-t">${rv(`<div class="sm num" style="font-size:26px;color:var(--fg);opacity:.7;margin-bottom:34px">${s.sub}</div>`, .6)}${rv(`<div class="kr" style="font-size:200px">${s.t}</div>`, .75)}</div>` }),

  end: () => ({ tr: 'f', html: `
    <div class="wall dimmed">${WALL.map((id, i) => `<img src="media/sq/${id}.jpg" alt="" style="transition-delay:${((i % 20) + Math.floor(i / 20)) * 26}ms">`).join('')}</div>
    <div class="mid">${rv('<div class="kr" style="font-size:210px">수고했어, 311🩷</div>', .6)}<div style="display:flex;align-items:baseline;justify-content:center;gap:30px;margin-top:40px"><div class="ws sc" style="font-size:130px;--d:1s">See you in</div>${rv('<div class="en end-y">2027</div>', .85)}</div></div>` }),

  /* 아멘(제일 큰 사건 → 02 사이) */
  amen: () => ({ tr: 'n', html: `<div class="amen"><img src="media/x/meme_amen.webp" alt=""></div>` }),

  mid: s => ({ tr: 'f', html: `<div class="sw sw-r">${rv(`<span class="kr" style="font-size:230px;font-weight:700">${s.t}</span>`, .3)}${rv(`(${s.sc || s.sub})`, .45)}</div><div class="cv-foot">${fd(`<span class="swm">${s.sub}</span>`, .6)}${fd('<span class="swm" style="text-align:right">2026<br>Year in review</span>', .7)}</div>` }),

  /* 장 표지: 사진 다섯 장이 흩어져 올라오고, 클릭하면 한 장이 화면 가득 */
  chap: s => {
    const k = s.k ?? 0, H = [470, 380, 560, 400, 480], R = [.12, .78, 0, .9, .38];
    let ws0 = s.ps.map((n, i) => H[i] * AR(n)); const g = 28;
    const f = Math.min(1, (1760 - g * (s.ps.length - 1)) / ws0.reduce((a, b) => a + b, 0));
    const hs = H.map(h => h * f); ws0 = ws0.map(w => w * f);
    const tot = ws0.reduce((a, b) => a + b, 0) + g * (s.ps.length - 1);
    let x = (1920 - tot) / 2; const zone = 640;
    const cards = s.ps.map((n, i) => {
      const w = ws0[i], h = hs[i], y = 70 + (zone - h) * R[i];
      const dx = i < k ? -1 : i > k ? 1 : 0;
      const c = `<div class="cd${i === k ? ' k' : ''}" style="left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;--i:${i};--fx:${dx * 1100}px;--fy:${-260 + i * 90}px">${im(n)}</div>`;
      x += w + g; return c;
    }).join('');
    return { steps: s.dday ? 2 : 1, tr: 'f', html: `<div class="chap">${cards}</div>${s.dday ? `<div class="scrim dd-s" data-at="2"></div><div class="dday" data-at="2">${rv(`<span class="kr">${s.dday}</span>`, .15)}</div>` : ''}
      <div class="ctitle">${s.sub ? rv(`<div class="sm num" style="margin-bottom:26px">${s.sub}</div>`, .5) : ''}${rv(`<div class="kr" style="font-size:${s.t.length > 4 ? 190 : s.t.length > 2 ? 230 : 290}px">${s.t}</div>`, .6)}${ws(s.sc, s.sc.length > 8 ? 170 : 230, 1.1, '', 'csc')}</div>` };
  },

  acc: s => ({ steps: s.items.length, html: `
    <div class="acc">${s.items.map((it, i) => `<div class="it" data-i="${i + 1}">${im(it.n, it.pos)}<div class="scrim"></div>
      <div class="lab"><div class="sm" style="color:rgba(255,255,255,.8);margin-bottom:16px">${it.sub}</div><div class="en" style="font-size:56px">${it.t}</div></div></div>`).join('')}</div>
    <div class="mid acc-t">${rv(`<div class="num" style="font-size:28px;color:rgba(255,255,255,.75);margin-bottom:40px">${s.sub}</div>`, .4)}${rv(`<div class="kr" style="font-size:300px">${s.t}</div>`, .5)}</div>` }),

  hero: s => ({ html: `${im(s.n, s.pos)}<div class="scrim"></div>
    <div class="hero-t">${rv(`<div class="sm">${s.sub}</div>`, .45)}<div class="hero-row">${rv(`<div class="en fitw" style="font-size:300px">${s.t}</div>`, .55)}${s.script ? `<div class="ws script" style="--d:1.1s">${s.script}</div>` : ''}</div></div>` }),

  full: s => ({ html: im(s.n, s.pos, s.sound) + cap(s) }),

  split: s => ({ html: `<div class="row">${s.ns.map((n, i) => `<div class="pn" style="flex-grow:${s.w ? s.w[i] : 1}">${im(n, s.pos && s.pos[i])}</div>`).join('')}</div>` + cap(s) }),

  /* 세 장: 왼쪽 두 장 위아래(들어오면 바로), 오른쪽 한 장 크게(클릭) — 자르지 않음 */
  trio: s => {
    const [a, b, c] = s.ns.map(AR), g = 24, q = 1 / (1 / a + 1 / b);
    let H = 952; if ((H - g) * q + g + H * c > 1792) H = (1792 - g + g * q) / (q + c);
    const w = (H - g) * q, wc = H * c, x0 = (1920 - (w + g + wc)) / 2, y0 = (1080 - H) / 2;
    const bx = [[x0, y0, w, w / a], [x0, y0 + w / a + g, w, w / b], [x0 + w + g, y0, wc, H]];
    return { steps: 1, tr: 'f', html: s.ns.map((n, i) => { const [x, y, ww, hh] = bx[i].map(Math.round);
      return `<div class="tri ${i < 2 ? 'tri-a' : 'tri-c'}" data-at="${i < 2 ? 0 : 1}" style="left:${x}px;top:${y}px;width:${ww}px;height:${hh}px;--i:${i}">${im(n)}</div>`; }).join('') };
  },

  /* 01 리마인드 — 제일 큰 사건(클릭: 큰 글자 → 숫자) */
  event: s => ({ steps: 2, tr: 'u', html: `
    <div class="qh">${rv('<div class="num">01</div>', .3)}${rv(`<div class="kr" style="font-size:72px;line-height:1.1">${s.t}</div>`, .42)}</div>
    <div class="ev-t" data-at="1">${rv(`<div class="kr">${s.big}</div>`, .05)}</div>
    <div class="ev-s">${s.stats.map((x, i) => `<div class="ev-c" data-at="2" style="--i:${i}"><div class="ev-l">${x[0]}</div><div class="ev-n"><span class="cnt" data-to="${x[1]}">0</span><span class="ev-u">${x[2]}</span></div></div>`).join('')}</div>` }),

  fit2: s => {
    const ms = s.ns.map(n => M(ID(n))); const gap = 36; let W = 902;
    let hs = ms.map(m => W * m.h / m.w); const maxH = Math.max(...hs);
    if (maxH > 860) { W = W * 860 / maxH; hs = ms.map(m => W * m.h / m.w); }
    const x0 = (1920 - (W * 2 + gap)) / 2;
    return { html: s.ns.map((n, i) => `<div class="box" style="left:${x0 + i * (W + gap)}px;top:${(1080 - hs[i]) / 2}px;width:${W}px;height:${hs[i]}px">${im(n)}</div>`).join('') + cap(s) };
  },

  center: s => { const m = M(ID(s.n)); const w = Math.round(1080 * m.w / m.h);
    return { html: `<div class="box" style="left:${(1920 - w) / 2}px;top:0;width:${w}px;height:1080px">${im(s.n, null, s.sound)}</div>` + cap(s) }; },

  /* 같은 날 여러 장: 가운데 더미에서 펼쳐짐 */
  collage: s => {
    const bs = rows(s.ns.map(AR), 1760, 920, 16);
    return { steps: s.seq ? s.ns.length - 1 : 0, tr: 'f', html: `<div class="cl${s.seq ? ' seq' : ''}">${s.ns.map((n, i) => { const b = bs[i];
      return `<div class="cl-b" data-at="${s.seq ? i : 0}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;${pile(b, i)};z-index:${i + 1}">${im(n, null, false, zst(s.z && s.z[n]))}</div>`; }).join('')}</div>` + cap(s) };
  },

  /* 과정: 클릭마다 한 장씩 */
  steps: s => {
    const ars = s.ns.map(AR), g = 16, W = 1760;
    const h = Math.min(700, (W - g * (ars.length - 1)) / ars.reduce((a, b) => a + b, 0));
    const rw = ars.reduce((a, b) => a + b * h, 0) + g * (ars.length - 1);
    let x = (1920 - rw) / 2; const y = 300 + (700 - h) / 2;
    const cards = s.ns.map((n, i) => { const w = ars[i] * h; const c = `<div class="st-b" data-at="${i}" style="left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px">${im(n)}</div>`; x += w + g; return c; }).join('');
    return { steps: s.ns.length - 1, tr: 'u', html: `${ws(s.sc, 150, .45, 'position:absolute;left:84px;top:70px')}${cards}` };
  },

  /* 스위스로 떠나는 날 */
  sad: s => { const w = Math.round(1080 * AR(s.n));
    return { steps: 1, tr: 'f', html: `<div class="sd" style="--w:${w}px">${im(s.n)}</div>
      <div class="sd-t" data-at="1">${rv('<div class="num" style="font-size:26px;color:var(--mute)">2026. 05. 09</div>', 1)}${rv('<div class="en" style="font-size:76px;margin-top:34px">Seoul — Zürich</div>', 1.2)}${ws('Miss you already', 132, 1.9, 'margin-top:40px')}</div>` }; },

  /* 랜선 연애 */
  ld: s => { const h = 760, wa = Math.round(h * AR(s.ns[0])), wb = Math.round(h * AR(s.ns[1]));
    return { steps: 2, tr: 'f', html: `
      <div class="ld-p ld-a" style="width:${wa}px;height:${h}px;--x:${960 - wa - 10}px">${im(s.ns[0])}</div>
      <div class="ld-p ld-b" style="width:${wb}px;height:${h}px;--x:${-(960 - wb - 10)}px">${im(s.ns[1])}</div>
      <div class="ld-mid" data-at="1">${ws('Long distance', 104, .15)}<div class="ld-line"><i></i></div><div class="en ld-km"><span class="ld-n">0</span> km</div><div class="ld-ends num"><span>Seoul</span><span>Zürich</span></div></div>
      <div class="ld-end" data-at="2">${ws('Still us', 190, .9)}</div>` }; },

  /* 02 */
  music: () => ({ steps: SONGS.length + 1, tr: 'f', html: `
    <div class="qh">${rv('<div class="num">02</div>', .3)}${rv('<div class="kr" style="font-size:72px;line-height:1.1">올해 가장 많이 들은 음악</div>', .42)}</div>
    <div class="mu-intro">${rv(`<div class="en" style="font-size:330px">Top ${SONGS.length}</div>`, .5)}${ws('Most played', 170, 1, 'margin:-40px 0 0 300px')}</div>
    ${SONGS.map((s, i) => `<div class="mu-s" data-i="${i + 1}">
      <div class="mu-disc"><i style="background-image:url('${s.art}')"></i></div>
      <div class="mu-art">${artImg(s)}</div>
      <div class="mu-txt"><div class="en mu-r">No.${s.r}</div><div class="mu-t">${s.t}</div><div class="mu-a">${s.a}</div></div>
    </div>`).join('')}
    <div class="mu-all">${[...SONGS].reverse().map((s, i) => `<div class="mu-row" style="--i:${i}"><div class="mu-sq">${artImg(s)}</div><div class="en mu-rr">No.${s.r}</div><div class="mu-tt">${s.t}</div><div class="mu-aa">${s.a}</div></div>`).join('')}</div>` }),

  /* 03 */
  goals: () => {
    const G = ['영어 공부 열심히 하기~~', '책 열심히 읽깅', '레전드 섹시 핫걸이 되어보기'];
    return { steps: 6, tr: 'f', html: head('03', '2027 목표 &amp;<br>원하는 나의 모습', 96) + `
      <div class="gl-w">${G.map((g, i) => `<div class="gl fd" data-at="${i + 1}" style="--d:.05s"><div class="gl-n">0${i + 1}</div><div class="kr gl-t">${g}</div></div>`).join('')}</div>
      <div class="gw" data-at="4">${fd('<div class="gw-l">원하는 나의 모습</div>', .1)}${rv('<div class="kr gw-t">AI한테 끌려가지<br>않는 사람</div>', .2)}${rv('<div class="gw-s">능력 업그레이드~~</div>', .45)}</div>
      <div class="memes" data-at="5">
        <div class="mm" style="left:250px;top:150px;width:640px;height:631px;--r:-4deg;--i:0">${xim('media/x/meme_noai.webp')}</div>
        <div class="mm" style="left:1030px;top:190px;width:640px;height:640px;--r:3deg;--i:1">${xim('media/x/meme_gpt.webp')}</div>
      </div>
      <div class="memes" data-at="6"><div class="mm big" style="left:${(1920 - 736) / 2}px;top:80px;width:736px;height:920px;--r:0deg;--i:0">${xim('media/x/meme_grow.webp')}</div></div>` };
  },

  /* 04 */
  man: () => {
    const L = [['아직도 잘 모르겠는데..', 'm1'], ['지적인 사람..?', 'm2'], ['다정한 사람..?', 'm2'], ['여전히 삘꽂히는 사람이 좋다....', 'm3']];
    return { steps: 5, tr: 'f', html: head('04', '내 남자의 조건', 96) + `
      <div class="mn">${L.map((l, i) => `<div class="mn-l ${l[1]}" data-at="${i + 1}">${rv(`<div class="kr">${l[0]}</div>`, .05)}</div>`).join('')}</div>
      <div class="tb" data-at="3">${xim('media/x/meme_twobuttons.webp')}<span class="tb1">지적인 사람</span><span class="tb2">다정한 사람</span></div>
      <div class="old" data-at="5">${ws('Throwback', 120, .9, 'position:absolute;left:80px;top:56px;z-index:3')}<div class="old-f">${xim('media/x/old_slide.webp')}</div></div>` };
  },

  /* 05: 제목 + 사진 한 장 크게 → 클릭: 판 정리(앉은 사진·캡처) → 클릭: QR(제목 아래 칸) */
  picks: s => {
    const [xa, xb] = s.xs, arA = AR(s.n), arB = xa[1] / xa[2], arC = xb[1] / xb[2];
    const g = 24, G = 48, y0 = 80, Hc = 1080 - 2 * y0;
    const W = (Hc - g) / (1 / arA + 1 / arB), hA = W / arA, hB = W / arB, wC = Hc * arC, Q = hB;
    const xR = 1840 - W, xC = xR - G - wC, bw = 1840 - xC, bh = bw / arA;
    const v = (k, x, y, w, h) => `--x${k}:${Math.round(x)}px;--y${k}:${Math.round(y)}px;--w${k}:${Math.round(w)}px;--h${k}:${Math.round(h)}px;`;
    const fa = [xR, y0, W, hA], fb = [xR, y0 + hA + g, W, hB];
    const a = v(0, xC, (1080 - bh) / 2, bw, bh) + v(1, ...fa) + v(2, ...fa);
    const b = v(0, ...fb) + v(1, ...fb) + v(2, ...fb);
    return { steps: 2, tr: 'f', html: head('05', '올해의 추천템', 96) + `
      <div class="pk pk-a" style="${a}">${im(s.n)}</div>
      <div class="pk pk-b" style="${b}">${xim(xa[0])}</div>
      <div class="pk-c" style="left:${Math.round(xC)}px;top:${y0}px;width:${Math.round(wC)}px;height:${Hc}px">${xim(xb[0])}</div>
      <div class="pk-q" style="left:80px;top:${Math.round(y0 + hA + g)}px;width:${Math.round(Q)}px;height:${Math.round(Q)}px"><div class="qr"><img src="media/x/qr_temu.svg" alt=""></div></div>` };
  },

  /* 06 편지: 한 문장씩, 모두 같은 크기로 한 장에 쌓임 */
  letter: s => {
    const P = [
      [['얘들아 안녕!'], ['우리가 어느덧 10년째 함께하는 해가 다가왔다니', '시간이 정말 야속하다~~']],
      [['언제나 각자의 위치에서, 누구보다 열심히 살아가는 내 친구들,'], ['너희는 정말 멋진 사람들이야.']],
      [['서로 응원하며 10년이라는 긴 시간을 너희와 함께 해서 새삼 행복하다.'], ['우리 내년에도 내후년에도 할머니가 되어서도'], ['지금처럼 서로의 행복을 빌어주고, 슬픈 일은 함께 나누며', '인생을 잘 살아가보자']],
      [['311, 너희 모두의 사랑, 커리어, 행복 -', '인생의 모든 부분을 응원할게']],
      [['2026년도 수고 많았어'], ['사랑한다 얘들아!!']],
    ];
    let k = 0;
    const body = P.map(p => `<p>${p.map(sn => { k++; return sn.map(l => `<span class="sn" data-at="${k}">${l}</span>`).join(''); }).join('')}</p>`).join('');
    const hearts = Array.from({ length: 46 }, (_, i) => { const a = (i * 137.5) % 360 * Math.PI / 180, r = 380 + (i * 53) % 520;
      return `<i style="--x0:${1180 + (i * 29) % 160}px;--y0:${860 + (i * 17) % 60}px;--tx:${Math.round(Math.cos(a) * r)}px;--ty:${Math.round(Math.sin(a) * r * .8 - 260)}px;--rt:${(i * 47) % 70 - 35}deg;--s:${34 + (i * 23) % 50}px;--dl:${(i % 12) * .035}s;--du:${2.2 + (i % 5) * .25}s">🩷</i>`; }).join('');
    return { steps: k, tr: 'f', html: `<div class="lw-ph" style="height:${Math.round(Math.min(720, 540 / AR(s.n)))}px">${im(s.n)}</div>
      <div class="lw-h">${rv('<div class="kr">To. 311에게</div>', .6)}</div>
      <div class="lw">${body}<span class="from" data-at="${k}">From. 혜윤</span></div>
      <div class="hearts" data-at="${k}">${hearts}</div>` };
  },

  /* 여행 경로(실제 좌표, 등장방형) */
  route: () => {
    const T = 230, P = { seoul: [1804.5, 312.7], hanoi: [1534.1, 524.4], zrh: [288.5, 187.3], mla: [364.9, 334.1], jtr: [504.7, 327.8] };
    const q = k => [P[k][0], P[k][1] + T];
    const legs = [['seoul', 'hanoi', 1], ['seoul', 'zrh', 2], ['zrh', 'mla', 3], ['mla', 'zrh', 4], ['zrh', 'jtr', 4]];
    const line = ([a, b, at]) => { const [x1, y1] = q(a), [x2, y2] = q(b); const L = Math.hypot(x2 - x1, y2 - y1).toFixed(0);
      return `<line class="rt-l" data-at="${at}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke-dasharray:${L};stroke-dashoffset:${L}"/>`; };
    const dot = k => { const [x, y] = q(k); return `<circle cx="${x}" cy="${y}" r="7"/>`; };
    const lab = (k, at, t, d, dx, dy, al = 'left') => { const [x, y] = q(k); return `<div class="rt-t" data-at="${at}" style="left:${x + dx}px;top:${y + dy}px;text-align:${al}${al === 'right' ? ';transform:translateX(-100%)' : ''}"><div class="en">${t}</div><div class="num">${d}</div></div>`; };
    return { steps: 4, tr: 'f', html: `<img class="rt-map" src="media/x/map_route.svg" alt="" style="top:${T}px">
      <svg class="rt-svg" viewBox="0 0 1920 1080">${legs.map(line).join('')}${['seoul', 'hanoi', 'zrh', 'mla', 'jtr'].map(dot).join('')}</svg>
      <div class="sw sw-top" style="top:64px"><div class="swl">${rv('Summer', .3)}${rv('(2026)', .4)}</div></div>
      ${lab('seoul', 0, 'Seoul', '', 0, 24, 'right')}
      ${lab('hanoi', 1, 'Vietnam', '07. 02 — 07. 08', 0, 28, 'right')}
      ${lab('zrh', 2, 'Switzerland', '07. 09 — 09. 03', -10, -118)}
      ${lab('mla', 3, 'Malta', '08. 07 — 08. 11', -20, 34)}
      ${lab('jtr', 4, 'Greece', '08. 26 — 08. 31', 40, 26)}` };
  },

  /* 한 문장만 */
  say: s => ({ tr: 'f', html: `<div class="say">${rv(s.t, .4)}</div>` }),

  /* 받은 사진 한 장(번호 없는 것) */
  pic: s => { const h = Math.min(1080 - 200, s.h, Math.round(1440 * s.h / s.w)), w = Math.round(h * s.w / s.h);   // 원래 크기보다 키우지 않음(안 깨지게)
    return { tr: 'z', html: `<div class="box" style="left:${(1920 - w) / 2}px;top:${(1080 - h) / 2}px;width:${w}px;height:${h}px">${xim(s.src)}</div>` }; },

  /* 몰타는 어디? */
  where: () => ({ steps: 1, tr: 'f', html: `<div class="wh"><img class="wh-map" src="media/x/map_med.svg" alt="">
      <div class="wh-l" style="left:868px;top:331px">Italy</div><div class="wh-l" style="left:1252px;top:456px">Greece</div><div class="wh-l" style="left:700px;top:700px">Tunisia</div><div class="wh-l" style="left:1043px;top:873px">Libya</div>
      <div class="wh-dot" style="left:939.5px;top:606px"></div></div>
      <div class="wh-t" data-at="1"><div class="en" style="font-size:150px">Malta</div><div class="num" style="font-size:26px;margin-top:22px">35.9°N &nbsp;14.5°E</div></div>
      <div class="sw sw-top" style="top:64px"><div class="swl">${rv('Where is', .3)}${rv('Malta?', .4)}</div></div>` }),

  q: s => {
    const h = head(s.no, s.t, 120);
    let ans = '', steps = 1;
    if (s.kind === 'letter') {
      const lines = ['311에게 하고 싶은 말을', '여기에 적어 줘'];
      ans = `<div class="qa" style="top:400px">${lines.map((l, i) => rv(`<div class="kr ph-t" style="font-size:64px;font-weight:700;line-height:1.35">${l}</div>`, .1 + i * .12, '', 1)).join('')}
        ${rv('<div class="kr" style="font-size:34px;font-weight:700;margin-top:60px;opacity:.6">혜윤이가</div>', .4, '', 1)}</div>`;
    }
    return { steps, tr: 'f', html: h + ans };
  },
};

/* ---------- 만들기 ---------- */
const AUTO = { full: ['r', 'u', 'r', 'c'], split: 'n', fit2: 'f', center: 'z', hero: 'c' };
let fullK = 0;
const slides = window.SLIDES.map((s, i) => {
  const b = B[s.type](s);
  const el = document.createElement('section');
  const auto = s.type === 'full' ? AUTO.full[fullK++ % 4] : AUTO[s.type];
  el.className = 'slide t-' + s.type; el.dataset.type = s.type; el.dataset.steps = b.steps || 0; el.dataset.tr = s.tr || b.tr || auto || 'r';
  el.innerHTML = b.html; stage.appendChild(el); el._spec = s; return el;
});
const pageno = document.createElement('div'); pageno.id = 'pageno'; stage.appendChild(pageno);

/* 사진 넣기(가까운 장 먼저, 나머지는 뒤에서 미리 받기) */
function fill(f) {
  if (f.dataset.ready) return; f.dataset.ready = 1;
  const id = ID(+f.dataset.n); const m = M(id); let el;
  if (m.k === 'vid') {
    el = document.createElement('video'); el.loop = true; el.playsInline = true; el.preload = 'auto';
    if (f.dataset.sound) { el.muted = false; el.volume = 1; } else { el.muted = true; el.setAttribute('muted', ''); }
    el.setAttribute('playsinline', ''); el.poster = `media/${id}.jpg`; el.src = `media/v/${id}.mp4`;
  } else { el = document.createElement('img'); el.alt = ''; el.decoding = 'async'; el.src = `media/w/${id}.webp`; }
  if (f.dataset.pos) el.style.objectPosition = f.dataset.pos;
  f.appendChild(el);
}
function load(i) { for (let k = i - 1; k <= i + 4; k++) if (slides[k]) $$('.im[data-n]', slides[k]).forEach(fill); }
let pre = false;
function prefetch() {
  if (pre) return; pre = true;
  const q = [...new Set($$('.im[data-n]').map(f => ID(+f.dataset.n)).filter(id => M(id).k !== 'vid'))].map(id => `media/w/${id}.webp`);
  q.push(...SONGS.map(s => s.art), 'media/x/meme_noai.webp', 'media/x/meme_gpt.webp', 'media/x/meme_grow.webp', 'media/x/meme_amen.webp', 'media/x/old_slide.webp', 'media/x/meme_twobuttons.webp', 'media/x/pick_sit.webp', 'media/x/pick_temu.webp');
  let k = 0; const one = () => { if (k >= q.length) return; const i = new Image(); i.onload = i.onerror = one; i.src = q[k++]; };
  for (let j = 0; j < 4; j++) one();
}

/* 큰 영어 제목은 폭에 맞춰 줄이기 */
function fitTitles() {
  const shrink = (sel, max, min) => $$(sel).forEach(e => { let fs = parseFloat(e.style.fontSize); while (e.scrollWidth > max && fs > min) { fs -= 4; e.style.fontSize = fs + 'px'; } });
  shrink('.fitw', 1760, 80); shrink('.fitc', 620, 60);
}

/* ---------- 표지: 한 해를 한 장씩 넘김 → 오늘에서 멈춤 ---------- */
const FL = WALL.filter((_, i) => i % 2 === 0);        // 배포_만들기.py 와 같은 규칙(media/f)
const FLIP = FL.filter((_, i) => i % 2 === 0);        // 실제로 넘기는 사진
const frame = $('.cv-frame', slides[0]); const cvD = $('.cv-d', slides[0]);
const TODAY = '2026. 12. 19';
const fmt = d => d ? `${d.slice(0, 4)}. ${d.slice(5, 7)}. ${d.slice(8, 10)}` : TODAY;
const hiRes = (id, i) => i < 0;   // 넘기는 사진은 media/f(1600px), 멈추는 마지막 장만 media/w(2560px)
const mk = (id, i) => { const e = new Image(); e.alt = ''; e.decoding = 'async'; e.src = hiRes(id, i) ? `media/w/${id}.webp` : `media/f/${id}.webp`; frame.appendChild(e); return e; };
const flImgs = FLIP.map((id, i) => mk(id, i));
const LAST = mk(ID(172), -1); LAST.classList.add('v');
addEventListener('load', () => [...flImgs, LAST].forEach(e => e.decode && e.decode().catch(() => {})));
let flT = [], flA = [];
function flicker(on) {
  flT.forEach(clearTimeout); flT = []; flA.forEach(a => a.cancel()); flA = [];
  flImgs.forEach(e => { e.style.zIndex = ''; });
  if (!on) { LAST.classList.add('v'); LAST.style.zIndex = ''; cvD.textContent = TODAY; return; }
  LAST.classList.remove('v');
  const n = flImgs.length; let t = 0; const anim = [];
  const page = (e, dur, from) => e.animate([{ clipPath: 'inset(0 0 0 100%)', transform: from }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { duration: dur, easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'forwards' });
  flImgs.forEach((e, i) => {
    const k = Math.min(1, i / 8, (n - 1 - i) / 10);  // 처음엔 천천히 → 빠르게 → 끝에서 다시 천천히
    const iv = Math.round(42 + (1 - k) * (1 - k) * 230);
    flT.push(setTimeout(() => {
      e.style.zIndex = i + 1; anim[i] = page(e, Math.max(180, Math.min(760, iv * 2.7)), 'translateX(12%) scale(1.08)'); flA.push(anim[i]);
      if (anim[i - 6]) { anim[i - 6].cancel(); flImgs[i - 6].style.zIndex = ''; }   // 다 덮인 장은 치움
      cvD.textContent = fmt(M(FLIP[i]).d);
    }, t));
    t += iv;
  });
  flT.push(setTimeout(() => {
    LAST.style.zIndex = n + 2; cvD.textContent = TODAY;
    flA.push(page(LAST, 1700, 'translateX(18%) scale(1.2)'));
  }, t + 200));
}

/* ---------- 노래 ---------- */
const AU = {}; let curA = null;
function fadeTo(a, v, ms, done) { const v0 = a.volume, t0 = performance.now();
  const tick = () => { const k = Math.min(1, (performance.now() - t0) / ms); a.volume = Math.max(0, Math.min(1, v0 + (v - v0) * k)); if (k < 1) requestAnimationFrame(tick); else if (done) done(); };
  requestAnimationFrame(tick); }
function song(i) {   // i = SONGS 번호, -1 = 끄기
  const s = SONGS[i];
  if (curA && s && curA._k === s.k) return;
  if (curA) { const o = curA; curA = null; fadeTo(o, 0, 600, () => o.pause()); }
  if (!s) return;
  let a = AU[s.k];
  if (!a) { a = AU[s.k] = new Audio(); a._k = s.k; a.preload = 'auto'; a.loop = true; a.onerror = () => { if (!a._fb) { a._fb = 1; a.src = `media/music/${s.k}.m4a`; a.play().catch(() => {}); } }; a.src = s.p; }
  a.currentTime = 0; a.volume = 0; const p = a.play(); if (p) p.catch(() => {});
  fadeTo(a, 1, 900); curA = a;
}

/* ---------- 거리 숫자 ---------- */
let kmRaf;
function km(el, on) {
  cancelAnimationFrame(kmRaf); const n = $('.ld-n', el); if (!n) return;
  if (!on) { n.textContent = '0'; return; }
  const t0 = performance.now(), T = 1900, goal = 8767;
  const tick = () => { const k = Math.min(1, (performance.now() - t0 - 350) / T); const e = k < 0 ? 0 : 1 - Math.pow(1 - k, 3);
    n.textContent = Math.round(goal * e).toLocaleString('en-US'); if (k < 1) kmRaf = requestAnimationFrame(tick); };
  kmRaf = requestAnimationFrame(tick);
}

/* ---------- 제일 큰 사건 숫자 ---------- */
function count(el, on) {
  if (on && el._cnt) return; el._cnt = on;
  $$('.cnt', el).forEach((n, i) => {
    cancelAnimationFrame(n._raf); const to = +n.dataset.to;
    const put = v => { n.textContent = (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-US'); };
    if (!on) { put(0); return; }
    const t0 = performance.now() + 450 + i * 260, T = Math.abs(to) > 999 ? 2600 : 1500;
    const tick = () => { const k = Math.min(1, Math.max(0, (performance.now() - t0) / T)); put(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) n._raf = requestAnimationFrame(tick); };
    n._raf = requestAnimationFrame(tick);
  });
}

/* ---------- 단계 ---------- */
const steps = el => +(el.dataset.steps || 0);
function vis(el, slide, st) { // 이 요소가 지금 단계에서 보여야 하나
  let p = el; while (p && p !== slide) { if (p.dataset && p.dataset.at != null && st < +p.dataset.at) return false; p = p.parentElement; } return true;
}
function apply(slide, st) {
  slide.dataset.step = st;
  const live = slide.classList.contains('cur');
  $$('[data-at]', slide).forEach(e => e.classList.toggle('on', live && st >= +e.dataset.at));
  $$('.rv,.fd,.ws,.lt', slide).forEach(e => e.classList.toggle('show', live && vis(e, slide, st)));
  const t = slide.dataset.type;
  if (t === 'chap') { $('.chap', slide).classList.toggle('show', live); $('.chap', slide).classList.toggle('open', live && st >= 1); $('.ctitle', slide).classList.toggle('gone', st >= 1); }
  if (t === 'acc') { $('.acc', slide).classList.toggle('act', st >= 1); $$('.acc .it', slide).forEach(it => it.classList.toggle('on', +it.dataset.i === st)); $('.acc-t', slide).classList.toggle('gone', st >= 1); }
  if (t === 'wall') { $('.wall', slide).classList.toggle('show', live); $('.wall', slide).classList.toggle('dimmed', st < 1); $('.wall-t', slide).classList.toggle('gone', st >= 1); }
  if (t === 'end') { $('.wall', slide).classList.toggle('show', live); }
  if (t === 'sad') { $('.sd', slide).classList.toggle('away', live && st >= 1); }
  if (t === 'ld') { slide.classList.toggle('s1', live && st >= 1); slide.classList.toggle('s2', live && st >= 2); km(slide, live && st >= 1); }
  if (t === 'music') {
    $$('.mu-s', slide).forEach(e => e.classList.toggle('on', live && +e.dataset.i === st));
    const L = SONGS.length;
    $('.mu-intro', slide).classList.toggle('gone', st >= 1); $('.mu-all', slide).classList.toggle('on', live && st >= L + 1);
    song(live ? (st >= L + 1 ? L - 1 : st - 1) : -1);
  }
  if (t === 'goals') { slide.classList.toggle('mem', live && st >= 5); }
  if (t === 'event') count(slide, live && st >= 2);
  if (t === 'man') { slide.classList.toggle('flash', live && st >= 5); }
  if (t === 'where') { $('.wh', slide).classList.toggle('zm', live && st >= 1); }
  if (t === 'letter') { $$('.lw .sn', slide).forEach(e => e.classList.toggle('now', live && +e.dataset.at === st)); }
  if (t === 'cover') flicker(live && st >= 1);
  $$('video', slide).forEach(v => { if (live && vis(v, slide, st)) { const p = v.play(); if (p) p.catch(() => { if (!v.muted) { v.muted = true; v.play().catch(() => {}); } }); } else v.pause(); });
}

const TR = /^(in|out)-/;
const clr = el => [...el.classList].filter(c => TR.test(c)).forEach(c => el.classList.remove(c));
let cur = -1, step = 0, outTimer;
function show(i, st, dir) {
  const a = slides[cur], b = slides[i]; if (!b) return;
  load(i);
  $$('.slide.out').forEach(s => { if (s !== a) cleanup(s); });
  const tr = b.dataset.tr || 'r';
  const k = dir === 0 ? 'f' : (tr === 'f' ? 'f' : (dir < 0 ? 'l' : tr));
  if (a && a !== b) {
    a.classList.remove('cur'); clr(a); a.classList.add('out', 'out-' + k);
    $$('video', a).forEach(v => v.pause());
    if (a.dataset.type === 'music') song(-1);
    clearTimeout(outTimer); outTimer = setTimeout(() => cleanup(a), 1300);
  }
  b.classList.remove('out'); clr(b);
  void b.offsetWidth;
  b.classList.add('cur', 'in-' + k);
  cur = i; step = st;
  apply(b, st);
  pageno.textContent = `${i + 1} / ${slides.length}`;
  history.replaceState(null, '', `#${i + 1}` + (st ? `.${st}` : ''));
}
function cleanup(s) { if (s.classList.contains('cur')) return; s.classList.remove('out'); clr(s); apply(s, -1); }

let lock = 0;
function next() {
  const now = Date.now(); if (now < lock) return; lock = now + 280;
  const s = slides[cur];
  if (step < steps(s)) { step++; apply(s, step); history.replaceState(null, '', `#${cur + 1}.${step}`); }
  else if (cur < slides.length - 1) show(cur + 1, 0, 1);
}
function prev() {
  const now = Date.now(); if (now < lock) return; lock = now + 220;
  const s = slides[cur];
  if (step > 0) { step--; apply(s, step); history.replaceState(null, '', `#${cur + 1}` + (step ? `.${step}` : '')); }
  else if (cur > 0) show(cur - 1, steps(slides[cur - 1]), -1);
}
addEventListener('click', e => { if (e.button === 0) next(); });
addEventListener('contextmenu', e => { e.preventDefault(); prev(); });
addEventListener('keydown', e => {
  if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'f' || e.key === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  else if (e.key === 'Home') show(0, 0, 0);
  else if (e.key === 'End') show(slides.length - 1, 0, 0);
});
let idle; addEventListener('mousemove', () => { document.body.classList.remove('nocur'); document.body.classList.add('moving'); clearTimeout(idle); idle = setTimeout(() => { document.body.classList.add('nocur'); document.body.classList.remove('moving'); }, 1600); });

const m = location.hash.match(/^#(\d+)(?:\.(\d+))?/);
const startI = m ? Math.min(slides.length - 1, +m[1] - 1) : 0, startS = m && m[2] ? +m[2] : 0;
document.fonts.ready.then(() => { fitTitles(); show(startI, startS, 0); setTimeout(prefetch, 1200); });
window.__deck = { show, slides, get cur() { return cur; }, get step() { return step; }, get audio() { return curA ? { k: curA._k, paused: curA.paused, t: +curA.currentTime.toFixed(1), src: curA.src.slice(0, 40) } : null; } };
})();
