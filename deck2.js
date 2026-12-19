/* 2026 연말정산 — 클릭 한 번 = 한 단계 */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $('#stage');
const ID = n => window.ORDER[n];
const M = id => window.MEDIA[id] || {};

function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1080); stage.style.transform = `translate(-50%,-50%) scale(${s})`; }
addEventListener('resize', fit); fit();

/* ---------- 조각 ---------- */
const im = (n, pos) => `<div class="im" data-n="${n}"${pos ? ` data-pos="${pos}"` : ''}></div>`;
const rv = (html, d = .3, cls = '', at) => `<div class="rv ${cls}" style="--d:${d}s"${at != null ? ` data-at="${at}"` : ''}><span>${html}</span></div>`;
const fd = (html, d = .35, cls = '', at, style = '') => `<div class="fd ${cls}" style="--d:${d}s;${style}"${at != null ? ` data-at="${at}"` : ''}>${html}</div>`;
const cap = s => s.cap ? `<div class="scrim"></div><div class="cap">${rv(s.cap, .55)}</div>` : '';

const WALL = (() => { const seen = new Set(); const out = [];
  window.ORDER.forEach(id => { const k = id.replace(/_2$|b$/, ''); if (seen.has(k)) return; seen.add(k); out.push(id); });
  return out.slice(0, 240); })();

const B = {
  cover: () => ({ steps: 1, tr: 'f', html: `
    ${fd('<span style="color:var(--fg)">311 연말정산</span>&nbsp;&nbsp;VOL. 04', .2, 'sm', null, 'position:absolute;left:80px;top:72px')}
    ${fd('2026. 12. 19', .2, 'sm num', null, 'position:absolute;left:80px;top:106px;font-size:20px')}
    <div class="cv-frame fd" style="--d:.1s"><div class="cv-date num"></div></div>
    <div style="position:absolute;left:80px;bottom:72px">
      ${rv('<div class="kr" style="font-size:64px;margin-bottom:40px">최혜윤</div>', .35)}
      ${rv('<div class="en" style="font-size:300px">2026</div>', .45)}
      ${rv('<div class="kr" style="font-size:232px;margin-top:6px">연말정산</div>', .6)}
    </div>` }),

  index: () => {
    const rows = [
      ['01', '2026 리마인드', '가장 큰 사건 &nbsp;·&nbsp; 잃은 것 / 얻은 것 &nbsp;·&nbsp; 올해의 나를 한 문장으로 표현 &nbsp;·&nbsp; 변화한 나 &nbsp;·&nbsp; 올해 가장 큰 깨달음 한 문장'],
      ['02', '올해 가장 많이 들은 음악'], ['03', '2027 목표 &amp; 원하는 나의 모습'], ['04', '내 남자의 조건'], ['05', '올해의 추천템'], ['06', 'To 311에게'],
    ];
    return { tr: 'f', html: `
      <div style="position:absolute;left:80px;top:150px">${rv('<div class="en" style="font-size:150px">Con<br>tents</div>', .3)}</div>
      <div class="toc">${rows.map((r, i) => `<div class="fd r" style="--d:${.35 + i * .08}s"><div class="n num">${r[0]}</div><div><div class="t">${r[1]}</div>${r[2] ? `<div class="s">${r[2]}</div>` : ''}</div></div>`).join('')}</div>` };
  },

  wall: s => ({ steps: 1, tr: 'f', html: `
    <div class="wall dimmed">${WALL.map((id, i) => `<img src="media/sq/${id}.jpg" alt="" style="transition-delay:${((i % 20) + Math.floor(i / 20)) * 26}ms">`).join('')}</div>
    <div class="mid wall-t">${rv(`<div class="sm num" style="font-size:26px;color:var(--fg);opacity:.7;margin-bottom:34px">${s.sub}</div>`, .6)}${rv(`<div class="kr" style="font-size:200px">${s.t}</div>`, .75)}</div>` }),

  end: () => ({ tr: 'f', html: `
    <div class="wall dimmed">${WALL.map((id, i) => `<img src="media/sq/${id}.jpg" alt="" style="transition-delay:${((i % 20) + Math.floor(i / 20)) * 26}ms">`).join('')}</div>
    <div class="mid">${rv('<div class="kr" style="font-size:210px">고마워, 311</div>', .6)}${rv('<div class="en" style="font-size:44px;letter-spacing:-.02em;margin-top:44px;opacity:.75">See you in 2027</div>', .8)}</div>` }),

  mid: s => ({ tr: 'f', html: `<div class="mid">${rv(`<div class="num" style="font-size:28px;color:var(--mute);margin-bottom:40px">${s.sub}</div>`, .3)}${rv(`<div class="kr" style="font-size:300px">${s.t}</div>`, .42)}</div>` }),

  window: s => {
    const m = M(ID(s.n)); const land = m.w >= m.h;
    const w = land ? 820 : 600, h = land ? Math.round(820 * m.h / m.w) : 760;
    const l = 1920 - 80 - w, t = 80;
    return { steps: 1, html: `
      <div class="win" style="--l:${l}px;--t:${t}px;--w:${w}px;--h:${h}px">${im(s.n, s.pos)}</div>
      <div class="wtitle">${s.sub ? rv(`<div class="sm" style="margin-bottom:30px">${s.sub}</div>`, .4) : ''}${rv(`<div class="kr" style="font-size:${s.t.length > 2 ? 230 : 300}px">${s.t}</div>`, .5)}</div>` };
  },

  acc: s => ({ steps: s.items.length, html: `
    <div class="acc">${s.items.map((it, i) => `<div class="it" data-i="${i + 1}">${im(it.n, it.pos)}<div class="scrim"></div>
      <div class="lab"><div class="sm" style="color:rgba(255,255,255,.8);margin-bottom:16px">${it.sub}</div><div class="en" style="font-size:56px">${it.t}</div></div></div>`).join('')}</div>
    <div class="mid acc-t">${rv(`<div class="num" style="font-size:28px;color:rgba(255,255,255,.75);margin-bottom:40px">${s.sub}</div>`, .4)}${rv(`<div class="kr" style="font-size:300px">${s.t}</div>`, .5)}</div>` }),

  hero: s => ({ html: `${im(s.n, s.pos)}<div class="scrim"></div>
    <div class="hero-t">${rv(`<div class="sm">${s.sub}</div>`, .45)}${rv(`<div class="en fitw" style="font-size:300px">${s.t}</div>`, .55)}</div>` }),

  full: s => ({ html: im(s.n, s.pos) + cap(s) }),

  split: s => ({ html: `<div class="row">${s.ns.map((n, i) => `<div class="pn" style="flex-grow:${s.w ? s.w[i] : 1}">${im(n, s.pos && s.pos[i])}</div>`).join('')}</div>` + cap(s) }),

  fit2: s => {
    const ms = s.ns.map(n => M(ID(n))); const gap = 36; let W = 902;
    let hs = ms.map(m => W * m.h / m.w); const maxH = Math.max(...hs);
    if (maxH > 860) { W = W * 860 / maxH; hs = ms.map(m => W * m.h / m.w); }
    const x0 = (1920 - (W * 2 + gap)) / 2;
    return { html: s.ns.map((n, i) => `<div class="box" style="left:${x0 + i * (W + gap)}px;top:${(1080 - hs[i]) / 2}px;width:${W}px;height:${hs[i]}px">${im(n)}</div>`).join('') + cap(s) };
  },

  center: s => { const m = M(ID(s.n)); const w = Math.round(1080 * m.w / m.h);
    return { html: `<div class="box" style="left:${(1920 - w) / 2}px;top:0;width:${w}px;height:1080px">${im(s.n)}</div>` + cap(s) }; },

  q: s => {
    const head = `<div class="qh">${rv(`<div class="num">${s.no}</div>`, .3)}${rv(`<div class="kr" style="font-size:120px;line-height:1.04">${s.t}</div>`, .42)}</div>`;
    let ans = '', steps = 1;
    if (s.kind === 'music') {
      ans = `<div class="slot fd" data-at="1" style="left:920px;top:80px;width:920px;height:920px;--d:.1s">앨범 커버</div>
        <div class="qa" style="top:auto;bottom:80px;right:1060px;height:auto">${rv('<div class="kr ph-t" style="font-size:110px;line-height:1.08">곡 제목</div>', .15, '', 1)}${rv('<div class="kr ph-t" style="font-size:44px;font-weight:650;margin-top:26px">아티스트</div>', .28, '', 1)}</div>`;
    } else if (s.kind === 'goals') {
      steps = 2;
      ans = `<div class="qa" style="right:1000px">${fd('<div class="sm" style="margin-bottom:24px">2027 목표</div>', .1, '', 1)}
        ${[1, 2, 3].map(i => fd(`<div class="qline"><span class="num">0${i}</span><span class="kr ph-t">목표 ${['하나', '둘', '셋'][i - 1]}</span></div>`, .1 + i * .1, '', 1)).join('')}</div>
        <div class="qa" style="left:1000px">${fd('<div class="sm" style="margin-bottom:24px">원하는 나의 모습</div>', .1, '', 2)}${rv('<div class="kr ph-t" style="font-size:72px;line-height:1.2">원하는 나의 모습을<br>한 문장으로</div>', .2, '', 2)}</div>`;
    } else if (s.kind === 'list') {
      steps = 5;
      ans = `<div class="qa" style="top:400px">${['하나', '둘', '셋', '넷', '다섯'].map((k, i) => fd(`<div class="qline"><span class="num">0${i + 1}</span><span class="kr ph-t">조건 ${k}</span></div>`, .05, '', i + 1)).join('')}</div>`;
    } else if (s.kind === 'picks') {
      ans = `<div class="qa" style="top:400px;display:flex;gap:36px">${[1, 2, 3].map(i => fd(`<div style="position:relative;width:560px;height:440px"><div class="slot" style="inset:0">사진</div></div><div style="display:flex;gap:22px;align-items:baseline;margin-top:26px"><span class="num" style="font-size:22px;color:var(--mute)">0${i}</span><span class="kr ph-t" style="font-size:44px">추천템 ${['하나', '둘', '셋'][i - 1]}</span></div>`, .1 + i * .12, '', 1)).join('')}</div>`;
    } else if (s.kind === 'letter') {
      const lines = ['311에게 하고 싶은 말을', '여기에 적어 줘'];
      ans = `<div class="qa" style="top:400px">${lines.map((l, i) => rv(`<div class="kr ph-t" style="font-size:64px;font-weight:700;line-height:1.35">${l}</div>`, .1 + i * .12, '', 1)).join('')}
        ${rv('<div class="kr" style="font-size:34px;font-weight:700;margin-top:60px;opacity:.6">혜윤이가</div>', .4, '', 1)}</div>`;
    }
    return { steps, tr: 'f', html: head + ans };
  },
};

/* ---------- 만들기 ---------- */
const slides = window.SLIDES.map((s, i) => {
  const b = B[s.type](s);
  const el = document.createElement('section');
  el.className = 'slide t-' + s.type; el.dataset.type = s.type; el.dataset.steps = b.steps || 0; el.dataset.tr = s.tr || b.tr || '';
  el.innerHTML = b.html; stage.appendChild(el); el._spec = s; return el;
});
const pageno = document.createElement('div'); pageno.id = 'pageno'; stage.appendChild(pageno);

/* 사진 넣기(가까운 장만) */
function fill(f) {
  if (f.dataset.ready) return; f.dataset.ready = 1;
  const id = ID(+f.dataset.n); const m = M(id); let el;
  if (m.k === 'vid') {
    el = document.createElement('video'); el.muted = true; el.loop = true; el.playsInline = true; el.preload = 'auto';
    el.setAttribute('muted', ''); el.setAttribute('playsinline', ''); el.poster = `media/${id}.jpg`; el.src = `media/${id}.mp4`;
  } else { el = document.createElement('img'); el.alt = ''; el.decoding = 'async'; el.src = `media/${id}.webp`; }
  if (f.dataset.pos) el.style.objectPosition = f.dataset.pos;
  f.appendChild(el);
}
function load(i) { for (let k = i - 1; k <= i + 3; k++) if (slides[k]) $$('.im[data-n]', slides[k]).forEach(fill); }

/* 큰 영어 제목은 폭에 맞춰 줄이기 */
function fitTitles() { $$('.fitw').forEach(e => { let fs = parseFloat(e.style.fontSize); while (e.scrollWidth > 1760 && fs > 80) { fs -= 6; e.style.fontSize = fs + 'px'; } }); }

/* ---------- 표지: 한 해가 빠르게 지나감 ---------- */
const FL = (() => { const ids = WALL.filter((_, i) => i % 2 === 0); return ids; })();
const frame = $('.cv-frame', slides[0]); const cvDate = $('.cv-date', frame);
const flImgs = FL.map(id => { const e = document.createElement('img'); e.alt = ''; e.src = `media/f/${id}.webp`; frame.appendChild(e); return e; });
const LAST = (() => { const e = document.createElement('img'); e.alt = ''; e.src = `media/f/${ID(172)}.webp`; e.className = 'v'; frame.appendChild(e); return e; })();
let flT = null;
function flicker(on) {
  clearTimeout(flT); flImgs.forEach(e => e.classList.remove('v'));
  if (!on) { LAST.classList.add('v'); cvDate.classList.remove('show'); return; }
  LAST.classList.remove('v'); cvDate.classList.add('show');
  let i = 0; const n = flImgs.length;
  const tick = () => {
    flImgs.forEach(e => e.classList.remove('v'));
    if (i >= n) { LAST.classList.add('v'); cvDate.textContent = '2026. 12. 19'; return; }
    flImgs[i].classList.add('v');
    const d = M(FL[i]).d || ''; cvDate.textContent = d ? `${d.slice(0, 4)}. ${d.slice(5, 7)}. ${d.slice(8, 10)}` : '';
    const p = i / n; const dur = p < .06 ? 150 - p * 1000 : p > .93 ? 60 + (p - .93) * 3600 : 30;
    i++; flT = setTimeout(tick, dur);
  };
  tick();
}

/* ---------- 단계 ---------- */
const steps = el => +(el.dataset.steps || 0);
function vis(el, slide, st) { // 이 요소가 지금 단계에서 보여야 하나
  let p = el; while (p && p !== slide) { if (p.dataset && p.dataset.at != null && st < +p.dataset.at) return false; p = p.parentElement; } return true;
}
function apply(slide, st) {
  slide.dataset.step = st;
  const live = slide.classList.contains('cur');
  $$('[data-at]', slide).forEach(e => e.classList.toggle('on', st >= +e.dataset.at));
  $$('.rv,.fd', slide).forEach(e => e.classList.toggle('show', live && vis(e, slide, st)));
  const t = slide.dataset.type;
  if (t === 'window') { $('.win', slide).classList.toggle('open', st >= 1); $('.wtitle', slide).classList.toggle('gone', st >= 1); }
  if (t === 'acc') { $('.acc', slide).classList.toggle('act', st >= 1); $$('.acc .it', slide).forEach(it => it.classList.toggle('on', +it.dataset.i === st)); $('.acc-t', slide).classList.toggle('gone', st >= 1); }
  if (t === 'wall') { $('.wall', slide).classList.toggle('show', live); $('.wall', slide).classList.toggle('dimmed', st < 1); $('.wall-t', slide).classList.toggle('gone', st >= 1); }
  if (t === 'end') { $('.wall', slide).classList.toggle('show', live); }
  if (t === 'cover') flicker(live && st >= 1);
  $$('video', slide).forEach(v => { if (live && vis(v, slide, st)) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); });
}

let cur = -1, step = 0, outTimer;
function show(i, st, dir) {
  const a = slides[cur], b = slides[i]; if (!b) return;
  load(i);
  $$('.slide.out').forEach(s => { if (s !== a) cleanup(s); });
  const tr = b.dataset.tr || (dir < 0 ? 'l' : 'r');
  const k = dir === 0 ? 'f' : (tr === 'f' ? 'f' : (dir < 0 ? 'l' : 'r'));
  if (a && a !== b) {
    a.classList.remove('cur', 'in-r', 'in-l', 'in-f'); a.classList.add('out', 'out-' + (k === 'f' ? 'f' : k));
    $$('video', a).forEach(v => v.pause());
    clearTimeout(outTimer); outTimer = setTimeout(() => cleanup(a), 1200);
  }
  b.classList.remove('out', 'out-r', 'out-l', 'out-f', 'in-r', 'in-l', 'in-f');
  void b.offsetWidth;
  b.classList.add('cur', 'in-' + k);
  cur = i; step = st;
  apply(b, st);
  pageno.textContent = `${i + 1} / ${slides.length}`;
  history.replaceState(null, '', `#${i + 1}` + (st ? `.${st}` : ''));
}
function cleanup(s) { if (s.classList.contains('cur')) return; s.classList.remove('out', 'out-r', 'out-l', 'out-f'); apply(s, -1); }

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
document.fonts.ready.then(() => { fitTitles(); show(startI, startS, 0); });
window.__deck = { show, slides, get cur() { return cur; }, get step() { return step; } };
})();
