// cảnh cây thông bên trong thiệp; gọi startScene() để bắt đầu. ?t=8 nhảy tới giây thứ 8
const startScene = (() => {
const q = new URLSearchParams(location.search);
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
  if (!started) { topEl.style.opacity = 0; botEl.style.opacity = 0; requestAnimationFrame(frame); return; } // chưa mở thiệp: không vẽ cảnh nặng, để chuyển động mở thư mượt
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
return startScene;
})();
