const q = new URLSearchParams(location.search);          // ?to=Tên  đổi người nhận
const MESSAGE = q.get('to') ? 'Gửi ' + q.get('to') + ' ♡' : 'merry xmas mah bbi ♡';
const $ = id => document.getElementById(id), rnd = Math.random, PI2 = Math.PI * 2;
const all = s => [...document.querySelectorAll(s)];

// ---------- nhạc ----------
const au = $('a'), btn = $('snd');
btn.onclick = () => au.paused ? au.play().catch(() => {}) : au.pause();
btn.addEventListener('click', e => e.stopPropagation());
au.onerror = () => { btn.textContent = 'Không tải được nhạc'; btn.disabled = true; };

// ---------- hình vẽ ----------
const f = n => n.toFixed(1);

// con dấu sáp: viền chảy không đều, dập nổi bông tuyết
const blob = (() => {
  let d = '';
  for (let i = 0; i < 120; i++) {
    const a = i / 120 * PI2, g = (c, w) => Math.exp(-Math.pow(Math.atan2(Math.sin(a - c), Math.cos(a - c)) / w, 2));
    const r = 42 + 2.2 * Math.sin(5 * a + .6) + 1.4 * Math.sin(9 * a + 2) + 5 * g(1.9, .2) + 4 * g(.9, .17) + 3 * g(3.8, .16);
    d += (i ? 'L' : 'M') + f(r * Math.cos(a)) + ',' + f(r * Math.sin(a));
  }
  return d + 'Z';
})();
const flake = (tr, color, w) => `<g transform="${tr}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"><use href="#flake"/></g>`;
$('seal').innerHTML = `<path d="${blob}" fill="url(#gWax)"/><circle r="30" fill="#000" opacity=".12"/>
<circle r="30" fill="none" stroke="#5c360f" stroke-width="2" transform="translate(.8,.8)"/><circle r="30" fill="none" stroke="#f0c985" stroke-opacity=".7" stroke-width="1.2" transform="translate(-.8,-.8)"/>
${flake('translate(1,1) scale(1.15)', '#5c360f', 3)}${flake('scale(1.15)', '#f6e3bd', 2.4)}`;
$('sealBack').innerHTML = `<path d="${blob}" fill="#5e3b17"/><circle r="28" fill="#4d2f10"/>`;

// cành bạch đàn + quả đỏ / hoa vàng
function leaves(x0, y0, x1, y1, n, size) {
  let s = `<path d="M${x0},${y0} L${x1},${y1}" stroke="#56654a" stroke-width="1.6" fill="none"/>`;
  const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
  for (let i = 1; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, r = size * (1.15 - .5 * t);
    for (const side of [-1, 1])
      s += `<ellipse cx="${f(x)}" cy="${f(y + side * r * .8)}" rx="${f(r)}" ry="${f(r * .78)}" fill="${['#6f8a6c', '#87a084', '#5c765c'][(i + side + 1) % 3]}" stroke="#4d6350" stroke-width=".6" transform="rotate(${f(ang + side * 18)} ${f(x)} ${f(y)})"/>`;
  }
  return s;
}
const dots = (cx, cy, n, spread, r, colors) => Array.from({ length: n }, (_, i) => {
  const a = i * 2.4, d = spread * Math.sqrt((i + .5) / n);
  return `<circle cx="${f(cx + Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d * 1.3)}" r="${r}" fill="${colors[i % colors.length]}"/>`;
}).join('');
const berries = (x, y) => dots(x, y, 11, 14, 4.2, ['#a3242c', '#c23a36', '#86181f']);
const blossom = (x, y) => dots(x, y, 26, 15, 2.8, ['#d9b23c', '#ecd06a', '#b8912a']);
const [tl, br] = all('.corner');
tl.innerHTML = leaves(34, 34, 112, 22, 6, 11) + leaves(34, 34, 18, 108, 5, 10) + blossom(48, 46);
br.innerHTML = leaves(34, 34, 100, 24, 5, 10) + leaves(34, 34, 22, 90, 4, 9) + berries(40, 42);

// lông vũ
$('feather').innerHTML = (() => {
  let s = '';
  for (let i = 0; i < 90; i++) {
    const t = i / 89, x = 12 + 150 * t, y = 46 - 14 * Math.sin(t * Math.PI * .8);
    const len = 27 * Math.sin(Math.PI * Math.min(1, .12 + t * .86)) * (1 - .25 * (i % 9 === 4));
    for (const side of [-1, 1])
      s += `<path d="M${f(x)},${f(y)} q${f(-len * .35)},${f(side * len * .55)} ${f(-len * .8)},${f(side * len * .72)}" stroke="${t < .09 ? '#e3c584' : i % 3 ? '#f7f1e3' : '#e6dcc6'}" stroke-width="1.9" opacity=".93" fill="none" stroke-linecap="round"/>`;
  }
  return s + '<path d="M6,46 Q90,22 196,44" stroke="#c9bb9a" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
})();

// giấy thư: mép xé răng cưa viền vàng, ở cạnh nào được chỉ định
function paper(edges, back) {
  const W = 1000, H = 494, j = () => rnd() * 7;
  const side = (x0, y0, x1, y1, rough, nx, ny) => {
    let d = '';
    for (let i = 1; i <= 40; i++) { const t = i / 40, k = rough && i < 40 ? j() : 0; d += `L${f(x0 + (x1 - x0) * t + nx * k)},${f(y0 + (y1 - y0) * t + ny * k)}`; }
    return d;
  };
  const d = 'M0,0' + side(0, 0, W, 0, edges.includes('t'), 0, 1) + side(W, 0, W, H, true, -1, 0) +
    side(W, H, 0, H, edges.includes('b'), 0, -1) + side(0, H, 0, 0, true, 1, 0) + 'Z';
  return `<svg class="face${back ? ' back' : ''}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}" fill="url(#${back ? 'gPaperBack' : 'gPaper'})" stroke="#c6a15a" stroke-opacity=".55" stroke-width="3"/>
  <path d="${d}" filter="url(#grain)" opacity=".35"/>${edges.includes('t') ? '' : '<path d="M8,2 H992" stroke="#8a744c" stroke-opacity=".22" stroke-width="3"/>'}</svg>`;
}
const [pMid, pBot, pTop] = all('.pn');
for (const [el, edges] of [[pMid, ''], [pBot, 'b'], [pTop, 't']]) el.innerHTML = paper(edges) + paper(edges, true);

$('to').textContent = $('bot').textContent = MESSAGE;

// ---------- nền: vệt bụi vàng lấp lánh ----------
const cv = $('dust'), ctx = cv.getContext('2d');
const dust = Array.from({ length: 260 }, (_, i) => {
  const t = rnd(), lane = i % 3, spread = (rnd() - .5) * (rnd() < .7 ? .07 : .3);
  return { x: t, y: [.3, .72, .95][lane] - t * [.24, .1, .3][lane] + spread, r: rnd() < .06 ? 1.7 : .4 + rnd() * .8, p: rnd() * PI2, v: .6 + rnd() * 1.8 };
});
function resize() {
  const k = Math.min(2, devicePixelRatio || 1);
  cv.width = innerWidth * k; cv.height = innerHeight * k; ctx.setTransform(k, 0, 0, k, 0, 0);
}
addEventListener('resize', resize); resize();
function frame(ms) {
  if (!cv.isConnected) return; // đã vào cảnh cây thông
  const T = ms / 1000;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.fillStyle = '#e9bd63';
  for (const d of dust) {
    ctx.globalAlpha = .12 + .55 * Math.max(0, Math.sin(T * d.v + d.p)) ** 2;
    ctx.beginPath();
    ctx.arc(((d.x + T * .004) % 1) * innerWidth, d.y * innerHeight + Math.sin(T * .3 + d.p) * 4, d.r, 0, PI2);
    ctx.fill();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- mở thiệp ----------
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; // chỉ tắt nhấp nhô lúc chờ; chuỗi mở thư là nội dung chính nên luôn chạy
const EASE = 'cubic-bezier(.45,.05,.25,1)';
const go = (el, kf, delay, duration, o) => el.animate(kf, { delay, duration, easing: EASE, fill: 'forwards', ...o });
const later = (ms, fn) => setTimeout(fn, ms);
const envParts = all('.ep'), letter = $('letter'), feather = $('feather');
const bob = calm ? [] : [...envParts, letter, feather].map(el =>
  el.animate([{ translate: '0 0' }, { translate: '0 -7px' }], { duration: 2200, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' }));

let opened = false;
function openCard() {
  if (opened) return; opened = true;
  au.play().catch(() => {});
  bob.forEach(a => a.cancel());
  go($('hint'), [{ opacity: 1 }, { opacity: 0 }], 0, 200, { fill: 'forwards' });
  $('hint').style.animation = 'none';

  // 1) con dấu bật lên, nắp lật ra sau (qua 90° thì xuống dưới lá thư)
  go($('seal'), [{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], 0, 260);
  go($('flap'), [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], 180, 620, { easing: 'cubic-bezier(.45,.05,.55,.95)' });
  later(490, () => $('fw').style.zIndex = 2);

  // 2) lá thư gấp ba được rút lên
  go(letter, [{ transform: 'translateY(0) scale(.84)' }, { transform: 'translateY(-37%) scale(.84)' }], 700, 750);

  // 3) phong bì rơi xuống, lông vũ bay đi, lá thư ra giữa
  later(1500, () => letter.style.zIndex = 9);
  for (const el of envParts) go(el, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(105vh) rotate(7deg)', opacity: .6 }], 1500, 800, { easing: 'cubic-bezier(.5,0,.75,.4)' });
  go(feather, [{ transform: 'none', opacity: 1 }, { transform: 'translate(-70%,240%) rotate(-25deg)', opacity: 0 }], 1450, 800);
  go(letter, [{ transform: 'translateY(-37%) scale(.84)' }, { transform: 'translateY(0) scale(1)' }], 1750, 800);

  // 4) mở hai nếp gấp, lộ tờ thiệp
  go(pTop, [{ transform: 'rotateX(-180deg)' }, { transform: 'rotateX(0deg)' }], 2250, 600);
  go(pBot, [{ transform: 'rotateX(180deg)' }, { transform: 'rotateX(0deg)' }], 2600, 600);
  for (const c of [tl, br]) go(c, [{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1 }], 2950, 450);
  go($('content'), [{ opacity: 0 }, { opacity: 1 }], 2850, 500);

  // 5) đọc lời chúc một nhịp rồi mờ vào cảnh cây thông
  later(4500, () => {
    startScene(); // chỉ chạy cảnh nặng khi các chuyển động trên đã xong, tránh giật
    go($('dust'), [{ opacity: 1 }, { opacity: 0 }], 0, 700);
    go($('stage'), [{ opacity: 1, scale: 1 }, { opacity: 0, scale: 1.08 }], 0, 700).finished.then(() => { $('stage').remove(); $('dust').remove(); }, () => {});
    go(document.querySelector('#top .ttl'), [{ opacity: 0 }, { opacity: 1 }], 200, 500);
  });
}
addEventListener('click', openCard);
$('epocket').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(); } });
