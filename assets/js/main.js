const q = new URLSearchParams(location.search);          // ?to=Tên  đổi người nhận, ?t=8 nhảy tới giây thứ 8
document.getElementById('bot').textContent = q.get('to') ? 'Gửi ' + q.get('to') + ' ♡' : 'merry xmas mah bbi ♡';

// ---------- nhạc ----------
const au = document.getElementById('a'), btn = document.getElementById('snd');
const sync = () => btn.textContent = au.paused ? '♪ Bật nhạc nền' : '♪ Tắt nhạc nền';
btn.onclick = () => au.paused ? au.play().catch(() => {}) : au.pause();
btn.addEventListener('pointerdown', e => e.stopPropagation());
au.onplay = au.onpause = sync;
au.onerror = () => { btn.textContent = 'Không tải được nhạc'; btn.disabled = true; };

// ---------- cảnh hạt ----------
const TH = 300, CYC = 17, D = 700, F = 700, PI2 = Math.PI * 2, rnd = Math.random;
const raw = [];
// mỗi hạt 14 số: đích xyz, điểm xuất phát xyz, t bắt đầu, thời lượng, rgb, kích thước, cố định(không xoay), pha nhấp nháy
const add = (tx, ty, tz, sx, sy, sz, t0, du, r, g, b, size, fx) =>
  raw.push(tx, ty, tz, sx, sy, sz, t0, du, r, g, b, size, fx ? 1 : 0, rnd() * PI2);
const treeR = y => 125 * (1 - y / TH) * (1 - .28 * ((y / TH * 4) % 1)) + 4; // tán thông 4 tầng

// cây: mọc từ gốc lên
for (let i = 0; i < 24000; i++) {
  const y = 10 + (TH - 10) * (1 - Math.sqrt(rnd())), a = rnd() * PI2;
  let r = treeR(y) * (.8 + .2 * rnd()); if (rnd() < .3) r *= Math.sqrt(rnd());
  const x = r * Math.cos(a), z = r * Math.sin(a);
  add(x, y, z, x * .1, y * .1, z * .1, .6 + y / TH * 3.2 + rnd() * .3, .9, 10 + rnd() * 40, 90 + rnd() * 130, 10 + rnd() * 40, 2, 0);
}
// mầm cây
for (let i = 0; i < 200; i++) {
  const a = rnd() * PI2, r = 5 * Math.sqrt(rnd()), y = rnd() * 24;
  add(r * Math.cos(a), y, r * Math.sin(a), r * Math.cos(a), y, r * Math.sin(a), .1, .5, 110, 70, 30, 2, 0);
}
// nền tuyết
for (let i = 0; i < 6000; i++) {
  const rad = 260 * Math.sqrt(rnd()), a = rnd() * PI2, x = rad * Math.cos(a), z = rad * Math.sin(a), v = 140 + rnd() * 100;
  const grass = rad < 170 && rnd() < .5;
  add(x, rnd() * 3, z, x * .3, 0, z * .3, rad / 260 * .8, .8, grass ? v * .4 : v, grass ? v * .8 : v, grass ? v * .4 : Math.min(255, v * 1.05), 2, 0);
}
// trái tim phía sau (đứng yên, không xoay theo cây)
for (let n = 0; n < 6000;) {
  const X = rnd() * 2.6 - 1.3, Y = rnd() * 2.6 - 1.3, v = X * X + Y * Y - 1;
  if (v * v * v - X * X * Y * Y * Y > 0) continue;
  n++;
  const x = X * 135, y = TH * .52 + (Y - .1) * 135, k = 90 + rnd() * 90;
  add(x, y, 110 + rnd() * 20, x * .3, TH * .52 + (y - TH * .52) * .3, 110, 3.8 + rnd(), 1, k, k * .12, k * .25, 2, 1);
}
// dây đèn đỏ quấn quanh cây
for (let i = 0; i < 1800; i++) {
  const s = i / 1800, y = 25 + s * (TH - 60), a = s * 4.5 * PI2, r = treeR(y) + 4;
  const x = r * Math.cos(a) + rnd() * 3 - 1.5, z = r * Math.sin(a) + rnd() * 3 - 1.5, yy = y + rnd() * 3 - 1.5;
  add(x, yy, z, x + rnd() * 60 - 30, yy + rnd() * 60 - 30, z + rnd() * 60 - 30, 4.8 + s * 1.6, .5, 200 + rnd() * 55, 20, 20, 2, 0);
}
// quả châu
const pal = [[240, 90, 170], [60, 120, 240], [160, 80, 230], [250, 150, 40], [255, 215, 70]];
for (let k = 0; k < 30; k++) {
  const y0 = 30 + rnd() * (TH - 70), a = rnd() * PI2, r0 = treeR(y0) + 5, c = pal[k % 5], t0 = 6.2 + rnd() * 1.4;
  const cx = r0 * Math.cos(a), cz = r0 * Math.sin(a);
  for (let i = 0; i < 45; i++) {
    let u, v, w; do { u = rnd() * 2 - 1; v = rnd() * 2 - 1; w = rnd() * 2 - 1; } while (u * u + v * v + w * w > 1);
    const x = cx + u * 7, y = y0 + v * 7, z = cz + w * 7, sh = .7 + .3 * (v + 1) / 2;
    add(x, y, z, x, y + 50, z, t0, .6, c[0] * sh, c[1] * sh, c[2] * sh, 2, 0);
  }
}
// ngôi sao đỉnh cây
for (let n = 0; n < 350;) {
  const x = rnd() * 32 - 16, y = rnd() * 32 - 16, rr = Math.hypot(x, y), th = Math.atan2(y, x) - Math.PI / 2;
  if (rr > 6 + 10 * Math.pow(Math.abs(Math.cos(2.5 * th)), 3)) continue;
  n++;
  add(x, TH + 14 + y, rnd() * 4 - 2, 0, TH * .6, 0, 6, .8, 255, 200 + rnd() * 30, 60, 2, 0);
}
// hộp quà
const gcols = [[220, 40, 50], [50, 90, 220], [150, 70, 220], [40, 170, 90], [240, 170, 40], [230, 80, 150], [40, 190, 200]];
for (let k = 0; k < 7; k++) {
  const ang = k / 7 * PI2 + .4, dist = 150 + rnd() * 70, cx = dist * Math.cos(ang), cz = dist * Math.sin(ang);
  const w = 34 + rnd() * 22, h = 26 + rnd() * 24, rot = rnd() * PI2, cr = Math.cos(rot), sr = Math.sin(rot);
  const c = gcols[k], rib = k % 2 ? [255, 215, 70] : [235, 235, 235];
  for (let i = 0; i < 1100; i++) {
    const u = rnd() * 2 - 1, v = rnd() * 2 - 1, f = (rnd() * 5) | 0; let lx, ly, lz;
    if (f === 0) { lx = u * w / 2; lz = v * w / 2; ly = h; }                         // mặt trên
    else if (f === 1) { lx = u * w / 2; ly = (v + 1) / 2 * h; lz = w / 2; }
    else if (f === 2) { lx = u * w / 2; ly = (v + 1) / 2 * h; lz = -w / 2; }
    else if (f === 3) { lz = u * w / 2; ly = (v + 1) / 2 * h; lx = w / 2; }
    else { lz = u * w / 2; ly = (v + 1) / 2 * h; lx = -w / 2; }
    const isR = Math.abs(u) < .14 || (f === 0 && Math.abs(v) < .14), m = (f === 0 ? 1 : .8) * (.85 + rnd() * .15), col = isR ? rib : c;
    const x = cx + lx * cr + lz * sr, z = cz - lx * sr + lz * cr;
    add(x, ly, z, x, ly + 150, z, 7.4 + k * .15, .8, col[0] * m, col[1] * m, col[2] * m, 2, 0);
  }
}
const P = Float32Array.from(raw), N = P.length / 14;

// nền sao + tuyết rơi (toạ độ màn hình)
const stars = Array.from({ length: 160 }, () => [rnd(), rnd(), rnd() * PI2]);
const flakes = Array.from({ length: 160 }, () => ({ x: rnd(), y: rnd(), v: .03 + rnd() * .05, p: rnd() * PI2 }));

const cv = document.getElementById('c'), ctx = cv.getContext('2d'), topEl = document.getElementById('top'), botEl = document.getElementById('bot');
let W, HH, img, b32, zb;
function resize() {
  W = cv.width = innerWidth; HH = cv.height = innerHeight;
  img = ctx.createImageData(W, HH); b32 = new Uint32Array(img.data.buffer); zb = new Float32Array(W * HH);
}
addEventListener('resize', resize); resize();

const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
// Cảnh chỉ bắt đầu chạy khi phong bì mở tới nhịp 4 (xem openCard bên dưới)
let t00 = 0, started = false, last = 0;
const seek = Number(q.get('t')) || 0;
function startScene() { started = true; t00 = performance.now() - seek * 1000; }
function frame(ms) {
  if (!started) { topEl.style.opacity = 1; botEl.style.opacity = 0; requestAnimationFrame(frame); return; } // chưa mở thiệp: không vẽ cảnh nặng, để chuyển động mở thư mượt
  const T = started ? ((ms - t00) / 1000) % CYC : 0, g = T > CYC - 1 ? CYC - T : 1, dt = Math.min(.1, (ms - last) / 1000); last = ms;
  b32.fill(0xff000000); zb.fill(1e9);
  const px_ = (x, y, v) => { if (x >= 0 && y >= 0 && x < W && y < HH) b32[y * W + x] = 0xff000000 | v << 16 | v << 8 | v; };
  for (const s of stars) { const v = (60 + 140 * (.5 + .5 * Math.sin(T * 2 + s[2]))) | 0; px_((s[0] * W) | 0, (s[1] * HH) | 0, v); }

  const rot = T * .45 - .3, ca = Math.cos(rot), sa = Math.sin(rot), tl = .28, ct = Math.cos(tl), st = Math.sin(tl);
  const sc = Math.min(.88 * W / 560, .78 * HH / 380), cx = W / 2, cy = HH / 2;
  for (let i = 0; i < N; i++) {
    const o = i * 14, p = (T - P[o + 6]) / P[o + 7];
    if (p <= 0) continue;
    const e = p >= 1 ? 1 : 1 - Math.pow(1 - p, 3);
    const x = P[o + 3] + (P[o] - P[o + 3]) * e, y = P[o + 4] + (P[o + 1] - P[o + 4]) * e - TH / 2, z = P[o + 5] + (P[o + 2] - P[o + 5]) * e;
    const x1 = P[o + 12] ? x : x * ca + z * sa, z1 = P[o + 12] ? z : -x * sa + z * ca;
    const y2 = y * ct + z1 * st, z2 = z1 * ct - y * st, f = F / (D + z2) * sc;
    const s = Math.max(1, (P[o + 11] * f) | 0), px = (cx + x1 * f) | 0, py = (cy - y2 * f) | 0;
    if (px < 0 || py < 0 || px + s > W || py + s > HH) continue;
    const m = (p >= 1 ? 1 : p) * g * (.35 + .65 * clamp01(.5 - z2 / 520)) * (.8 + .2 * Math.sin(T * 4 + P[o + 13]));
    const col = 0xff000000 | Math.min(255, P[o + 10] * m) << 16 | Math.min(255, P[o + 9] * m) << 8 | Math.min(255, P[o + 8] * m);
    for (let dy = 0; dy < s; dy++) for (let dx = 0, j = (py + dy) * W + px; dx < s; dx++, j++) if (z2 < zb[j]) { zb[j] = z2; b32[j] = col; }
  }
  for (const f of flakes) {
    f.y += f.v * dt; if (f.y > 1) { f.y = 0; f.x = rnd(); }
    const x = ((f.x + .02 * Math.sin(f.y * 12 + f.p)) * W) | 0, y = (f.y * HH) | 0, v = (230 * g) | 0;
    px_(x, y, v); px_(x + 1, y, v); px_(x, y + 1, v); px_(x + 1, y + 1, v);
  }
  ctx.putImageData(img, 0, 0);
  topEl.style.opacity = g; // tiêu đề duy nhất: hiện từ màn phong bì tới hết cảnh
  botEl.style.opacity = clamp01((T - 8.6) / .8) * g;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- phong bì niêm phong sáp ----------
const $ = id => document.getElementById(id);
const wrap = $('env-wrap'), env = $('env'), flap = $('flap'), seal = $('seal'), card = $('card'), hint = $('hint'),
  bd = $('bd'), fx = $('fx'), glow = $('glow'), shadow = $('shadow'), fsh = $('fsh');
$('to').textContent = botEl.textContent;

// hậu cảnh: đốm sáng bokeh vàng + tuyết rơi (CSS thuần, không có vòng lặp JS)
for (let i = 0; i < 16; i++) {
  const b = document.createElement('i'), s = 28 + rnd() * 80;
  b.className = 'bk';
  b.style.cssText = `left:${rnd() * 100}%;top:${rnd() * 100}%;width:${s}px;height:${s}px;--o:${.25 + rnd() * .5};animation-duration:${5 + rnd() * 6}s,${14 + rnd() * 12}s;animation-delay:${-rnd() * 8}s,${-rnd() * 14}s`;
  fx.appendChild(b);
}
for (let i = 0; i < 40; i++) {
  const f = document.createElement('i'), s = 2 + rnd() * 3.5;
  f.className = 'sn';
  f.style.cssText = `left:${rnd() * 100}%;width:${s}px;height:${s}px;opacity:${.35 + rnd() * .55};--dx:${(rnd() - .5) * 80}px;animation-duration:${9 + rnd() * 10}s;animation-delay:${-rnd() * 18}s`;
  fx.appendChild(f);
}

// con dấu sáp: viền sáp chảy không đều (có vài giọt ở dưới), dập nổi bông tuyết
const blob = (() => {
  let d = '';
  for (let i = 0; i < 140; i++) {
    const a = i / 140 * PI2, g = (c, w) => Math.exp(-Math.pow(Math.atan2(Math.sin(a - c), Math.cos(a - c)) / w, 2));
    const r = 38 + 2.4 * Math.sin(5 * a + .6) + 1.7 * Math.sin(9 * a + 2) + 1.1 * Math.sin(14 * a + 1) + 5.5 * g(1.95, .2) + 4.2 * g(1.05, .17) + 3 * g(3.7, .15) + 2.5 * g(5.6, .2);
    d += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1);
  }
  return d + 'Z';
})();
const flake = (tr, st, so, sw) => `<g fill="none" stroke-linecap="round" transform="${tr}" stroke="${st}" stroke-opacity="${so}" stroke-width="${sw}"><use href="#flake"/></g>`;
const sealArt = `<path d="${blob}" fill="url(#gWax)" stroke="rgba(70,38,4,.55)" stroke-width="1"/>
<path d="${blob}" fill="none" stroke="rgba(255,236,170,.5)" stroke-width="1.1" transform="scale(.96)"/>
<circle r="28.5" fill="url(#gDisc)"/>
<circle r="28.5" fill="none" stroke="#6e4410" stroke-opacity=".65" stroke-width="1.6" transform="translate(.8,.8)"/>
<circle r="28.5" fill="none" stroke="#fff2c2" stroke-opacity=".75" stroke-width="1.2" transform="translate(-.7,-.7)"/>
<circle r="28.5" fill="none" stroke="#a87220" stroke-width=".8"/>
<circle r="24.5" fill="none" stroke="#8a5a14" stroke-opacity=".5" stroke-width=".6" stroke-dasharray="1.2 2.2"/>
${flake('translate(.8,.8)', '#6b410c', .7, 2.2)}${flake('translate(-.6,-.6)', '#fff3c4', .85, 1.6)}${flake('', '#c28f2e', 1, 1.8)}
<circle r="2.2" fill="#b98324"/>
<ellipse cx="-14" cy="-20" rx="14" ry="7" fill="#fff" opacity=".16" transform="rotate(-35 -14 -20)"/>
<g clip-path="url(#discclip)"><g class="sheen"><rect x="-8" y="-50" width="16" height="100" fill="url(#gSheen)" transform="skewX(-20)"/></g></g>`;
for (const h of seal.children) h.innerHTML = sealArt;

// nhành thông + quả đỏ + ruy băng vàng ở góc dưới phong bì
$('sprig').innerHTML = (() => {
  const P0 = [4, 60], C = [44, 64], P2 = [96, 16], cols = ['#1f5a34', '#2f7a46', '#3d9156', '#17482b'];
  const B = t => [0, 1].map(k => (1 - t) ** 2 * P0[k] + 2 * (1 - t) * t * C[k] + t * t * P2[k]);
  let s = `<path d="M${P0} Q${C} ${P2}" fill="none" stroke="#4a2e12" stroke-width="1.6" stroke-linecap="round"/>`;
  for (let i = 0, t = .06; t <= .99; i++, t += .035) {
    const [x, y] = B(t), [x2, y2] = B(t + .01), a = Math.atan2(y2 - y, x2 - x), L = 15 * (1 - .45 * t);
    for (const sd of [-1, 1]) {
      const aa = a + sd * (.95 + .12 * Math.sin(i * 1.9)), l = L * (.85 + .15 * Math.sin(i * 1.7 + sd));
      s += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + Math.cos(aa) * l).toFixed(1)}" y2="${(y + Math.sin(aa) * l).toFixed(1)}" stroke="${cols[(i + (sd > 0 ? 2 : 0)) % 4]}" stroke-width="1.5" stroke-linecap="round"/>`;
    }
  }
  const [bx, by] = B(.52);
  for (const [dx, dy] of [[-3, -5], [3, -3], [0, 2]])
    s += `<circle cx="${(bx + dx).toFixed(1)}" cy="${(by + dy).toFixed(1)}" r="3.3" fill="#d9253f"/><circle cx="${(bx + dx - 1).toFixed(1)}" cy="${(by + dy - 1.1).toFixed(1)}" r="1" fill="#fff" opacity=".7"/>`;
  return s + `<path d="M10,57 C7,64 4,68 1,69.5 M11,57 C14,64 17,67 21,68.5" fill="none" stroke="url(#gGold)" stroke-width="2.4" stroke-linecap="round"/>
<ellipse cx="3.5" cy="51" rx="9" ry="4.6" transform="rotate(-38 3.5 51)" fill="url(#gGold)" stroke="#9a6a14" stroke-width=".5"/><ellipse cx="17.5" cy="48.5" rx="9" ry="4.6" transform="rotate(32 17.5 48.5)" fill="url(#gGold)" stroke="#9a6a14" stroke-width=".5"/>
<circle cx="10.5" cy="54.5" r="3.2" fill="#c89a32" stroke="#8a5a14" stroke-width=".6"/>`;
})();

const EASE = 'cubic-bezier(.22,.8,.3,1)', EASE_IO = 'cubic-bezier(.45,.05,.55,.95)', EASE_BIG = 'cubic-bezier(.65,0,.25,1)'; // EASE_IO đối xứng: 90° đúng giữa thời gian lật nắp
const ani = (el, kf, o) => el.animate(kf, { fill: 'forwards', easing: EASE, ...o });
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bobOpt = { duration: 2600, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' };
const bob = calm ? null : env.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-9px)' }], bobOpt);
if (!calm) shadow.animate([{ opacity: .9, transform: 'scaleX(1)' }, { opacity: .6, transform: 'scaleX(.9)' }], bobOpt);

function sparkle(n) { // bụi vàng toả quanh miệng phong bì
  const e = env.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), z = 3 + rnd() * 4;
    s.className = 'sp';
    s.style.cssText = `left:${e.left + e.width * (.1 + rnd() * .8)}px;top:${e.top + e.height * (.02 + rnd() * .12)}px;width:${z}px;height:${z}px`;
    wrap.appendChild(s);
    s.animate([{ transform: 'translate(0,0) scale(.3)', opacity: 0 }, { opacity: 1, offset: .25 },
      { transform: `translate(${(rnd() - .5) * 110}px,${-50 - rnd() * 150}px) scale(1)`, opacity: 0 }],
      { duration: 900 + rnd() * 700, delay: rnd() * 600, easing: 'ease-out', fill: 'both' }).onfinish = () => s.remove();
  }
}

const ghost = (el, ms, o = {}) => ani(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'linear', ...o });

// 0.8s: tờ thiệp đã thoát khỏi miệng phong bì → chuyển ra ngoài #env (để không bị phong bì che), phong bì trượt xuống và biến mất
function dropEnvelope() {
  const r = card.getBoundingClientRect();
  card.getAnimations().forEach(a => a.cancel());
  Object.assign(card.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', transform: 'none', zIndex: 3 });
  wrap.appendChild(card);
  env.style.pointerEvents = 'none';
  ani(env, [{ transform: getComputedStyle(env).transform, opacity: 1 }, { transform: 'translateY(150%)', opacity: 0 }], { duration: 450 });
  ghost(shadow, 450); ghost(glow, 450);
  showCard();
}

// tờ thiệp giữ nguyên hình dạng, chỉ trôi ra giữa màn hình và phóng to (không kéo giãn); giữ ngắn để đọc lời chúc rồi mờ vào cảnh cây thông
function showCard() {
  const r = card.getBoundingClientRect(), s = Math.min(innerWidth * .9 / r.width, innerHeight * .7 / r.height, 1.9);
  const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
  ani(card, [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx}px,${dy}px) scale(${s})` }], { duration: 500, easing: EASE_BIG });
  setTimeout(intoScene, 500 + 600);
}

function intoScene() {
  startScene(); // chỉ chạy cảnh nặng khi các chuyển động trên đã xong, tránh giật
  ani(card, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: 'linear' }).finished.then(() => wrap.remove(), () => {});
  ghost(bd, 500); ghost(fx, 500);
  ani($('top').firstElementChild, [{ opacity: 0 }, { opacity: 1 }], { delay: 200, duration: 400, easing: 'linear' });
}

let opened = false;
function openCard() {
  if (opened) return; opened = true;
  if (au.paused) au.play().catch(() => {}); // chạm là một thao tác người dùng nên trình duyệt cho phát nhạc
  if (bob) bob.pause();
  ghost(hint, 200);
  for (const el of [$('top').firstElementChild, $('sub')]) ghost(el, 250); // tiêu đề mờ đi để nhường chỗ cho nắp và tờ thiệp
  const [h1, h2] = seal.children, c = 'translate(-50%,-50%)';
  // giai đoạn 1 (0–0.5s): sáp nứt đôi rồi mờ, nắp lật ra sau, qua 90° (đúng giữa lúc lật) thì xuống lớp dưới tờ thiệp
  ani(seal, [{ transform: c + ' scale(1)', opacity: 1 }, { transform: c + ' scale(1.14)', opacity: 1, offset: .45 }, { transform: c + ' scale(1.14)', opacity: 0 }], { duration: 250 });
  ani(h1, [{ transform: 'none' }, { transform: 'translate(-7px,2px) rotate(-9deg)' }], { duration: 250 });
  ani(h2, [{ transform: 'none' }, { transform: 'translate(7px,2px) rotate(9deg)' }], { duration: 250 });
  ani(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { delay: 80, duration: 420, easing: EASE_IO });
  ghost(fsh, 200, { delay: 80 });
  setTimeout(() => flap.style.zIndex = 1, 290);
  // giai đoạn 2 (0.35–0.8s): tờ thiệp trượt thẳng lên, thoát hẳn khỏi miệng phong bì (không để đỉnh thiệp vượt mép trên màn hình)
  const cr = card.getBoundingClientRect(), er = env.getBoundingClientRect(), ty = Math.max(0, Math.min(cr.bottom - er.top + 6, cr.top - 10));
  ani(card, [{ transform: 'translateY(0)' }, { transform: `translateY(${-ty}px)` }], { delay: 350, duration: 450, easing: EASE_IO });
  setTimeout(() => sparkle(36), 350);
  setTimeout(dropEnvelope, 800);
}
wrap.addEventListener('click', openCard);
env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(); } });
