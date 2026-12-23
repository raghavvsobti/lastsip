// Two live pictures drawn by Skia (CanvasKit, the same engine the app uses).
let kit;
const loadScript = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
export function skia() {
  kit ??= loadScript('js/canvaskit.js').then(() => window.CanvasKitInit({ locateFile: (f) => window.__wasm ?? `js/${f}` }));
  return kit;
}

function surfaceFor(CK, canvas, cap) {
  const d = Math.min(devicePixelRatio, cap), w = Math.max(1, Math.round(canvas.clientWidth * d)), h = Math.max(1, Math.round(canvas.clientHeight * d));
  canvas.width = w; canvas.height = h;
  const s = CK.MakeWebGLCanvasSurface(canvas) ?? CK.MakeSWCanvasSurface(canvas);
  return { s, d, w, h };
}

// ---------------------------------------------------------------- the craving wave
const WAVE = `
uniform float2 R; uniform float t; uniform float lift; uniform float3 touch;
float hash(float2 p){ return fract(sin(dot(p, float2(41.3, 289.1))) * 43758.5); }
float swell(float x, float k, float asp){
  float c = (x - .5) * asp;
  float w = c > 0. ? .52 : .36;
  float s = lift * .21 * exp(-c * c / (w * w)) * k;
  s += .012 * sin(c * 7. + t * .9 + k * 4.) + .007 * sin(c * 13. - t * 1.2 + k * 9.);
  float dx = (x - touch.x) * asp;
  s += touch.z * .035 * exp(-dx * dx * 14.) * cos(dx * 26. - t * 7.);
  return s;
}
half4 main(float2 p){
  float2 u = p / R; float asp = min(R.x / R.y, 2.2);
  float3 col = mix(float3(.98,.66,.47), float3(.99,.86,.71), smoothstep(0., .66, u.y));
  col = mix(col, float3(.93,.50,.40), smoothstep(.30, 0., u.y) * .55);
  float2 q = float2((u.x - .5) * R.x / R.y, u.y - .60 + lift * .12);
  float sun = length(q - float2(0., -.075));
  col += float3(1.,.55,.25) * .20 * exp(-sun * 5.);
  col = mix(float3(1.,.55,.30), col, smoothstep(.0715, .0735, sun));
  for (int i = 0; i < 5; i++) {
    float f = float(i); float k = 1. - f * .13;
    float y = .60 + f * .075 - swell(u.x + f * .021, k, asp);
    float d = u.y - y;
    float e = 1.6 / R.y;
    float3 deep = mix(float3(.10,.47,.46), float3(.02,.21,.22), f / 4.);
    float3 body = mix(deep * 1.18, deep * .80, smoothstep(0., .22, d));
    float n = d * R.y / (9. + f * 2.5);
    float ln = 1. - smoothstep(.0, .16, abs(fract(n) - .5) - .02);
    body += ln * .085 * exp(-d * 10.);
    float cover = smoothstep(-e, e, d);
    col = mix(col, body, cover);
    float foam = smoothstep(.0065, .0, abs(d - .003)) * (i == 0 ? .95 : .38);
    col = mix(col, float3(1.,.95,.87), foam);
  }
  col += (hash(p) - .5) * .035;
  return half4(half3(col), 1.);
}`;

export async function wave(canvas, opts) {
  const CK = await skia();
  const fx = CK.RuntimeEffect.Make(WAVE, (e) => console.warn(e));
  let S = surfaceFor(CK, canvas, 1.5);
  const paint = new CK.Paint();
  const st = { lift: 0.2, goal: 0.2, touch: [0.5, 0, 0], on: false };
  canvas.addEventListener('pointermove', (e) => { const b = canvas.getBoundingClientRect(); st.touch = [(e.clientX - b.left) / b.width, 0, 1]; });
  let W = canvas.clientWidth;
  addEventListener('resize', () => { if (canvas.clientWidth !== W) { W = canvas.clientWidth; S.s.delete(); S = surfaceFor(CK, canvas, 1.5); draw(performance.now()); } });
  function draw(ms) {
    st.touch[2] *= 0.985;
    const sh = fx.makeShader([S.w, S.h, opts.still ? 1 : ms / 1000, st.lift, st.touch[0], st.touch[1], st.touch[2]]);
    paint.setShader(sh); S.s.getCanvas().drawPaint(paint); S.s.flush(); sh.delete();
  }
  let last = 0;
  function loop(ms) {
    if (!st.on) return;
    requestAnimationFrame(loop);
    if (ms - last < 15) return;
    last = ms; st.lift = opts.lift(ms); draw(ms);
  }
  new IntersectionObserver(([e]) => { const was = st.on; st.on = e.isIntersecting && !opts.still; if (st.on && !was) requestAnimationFrame(loop); }).observe(canvas);
  draw(1000); canvas.classList.add('on');
  return { redraw: () => { st.lift = opts.lift(performance.now()); draw(performance.now()); } };
}

// ---------------------------------------------------------------- a year of glasses
export async function year(canvas, still) {
  const CK = await skia();
  let S = surfaceFor(CK, canvas, 2), W = canvas.clientWidth;
  const c4 = (h, a = 1) => CK.Color4f(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255, a);
  const cup = CK.Path.MakeFromSVGString('M2 1 H18 L15.6 25 Q15.4 27 13.4 27 H6.6 Q4.6 27 4.4 25 Z');
  const fill = CK.Path.MakeFromSVGString('M3 10 H17 L15.5 24.6 Q15.3 26 13.4 26 H6.6 Q4.7 26 4.5 24.6 Z');
  const P = (h, a, stroke) => { const p = new CK.Paint(); p.setAntiAlias(true); p.setColor(c4(h, a)); if (stroke) { p.setStyle(CK.PaintStyle.Stroke); p.setStrokeWidth(stroke); } return p; };
  const glass = P('#ffffff', 0.55), rim = P('#3b1a2a', 0.8, 1.5), tones = ['#c4503f', '#a93a3f', '#8c2f3b', '#d96f4a'].map((h) => P(h, 1));
  let want = 0, shown = 0, clear = 0, t0 = 0, away = false, busy = false;
  function draw(now) {
    const c = S.s.getCanvas(), w = S.w, h = S.h, n = Math.round(shown);
    c.clear(CK.TRANSPARENT);
    const m = Math.max(n, 1);
    let cell = Math.sqrt((w * h) / (m * 1.42)); cell = Math.min(cell, 74 * S.d);
    let cols = Math.max(1, Math.floor(w / cell)); while (Math.ceil(m / cols) * (w / cols) * 1.42 > h && cols < 400) cols++;
    const cw = Math.min(w / cols, 74 * S.d), ch = cw * 1.42, k = (cw * 0.72) / 20, rows = Math.ceil(m / cols), x0 = (w - cols * cw) / 2, y0 = Math.max(0, (h - rows * ch) / 2);
    let moving = false;
    for (let i = 0; i < n; i++) {
      const col = i % cols, row = (i / cols) | 0;
      let x = x0 + col * cw + cw * 0.14, y = y0 + row * ch + ch * 0.06, r = 0, a = 1;
      if (away) {
        const q = (now - t0) / 1000 - ((rows - row) / rows) * 0.7 - ((i * 7919) % 97) / 97 * 0.5;
        if (q > 0) { y += q * q * 1500 * S.d; r = q * (((i * 31) % 7) - 3) * 60; }
        if (y > h) continue;
        moving = true;
      }
      c.save(); c.translate(x, y); c.scale(k, k); if (r) c.rotate(r, 10, 14);
      c.drawPath(cup, glass); c.drawPath(fill, tones[(i * 5 + row) % 4]); if (k * 20 > 9) c.drawPath(cup, rim);
      c.restore();
    }
    S.s.flush();
    return moving;
  }
  function tick(now) {
    if (!away) shown += (want - shown) * 0.2;
    if (Math.abs(want - shown) < 0.6) shown = want;
    const m = draw(now);
    if (m || (!away && shown !== want)) requestAnimationFrame(tick); else busy = false;
  }
  const go = () => { if (still) { shown = want; if (away) { S.s.getCanvas().clear(CK.TRANSPARENT); S.s.flush(); } else draw(0); return; } if (!busy) { busy = true; requestAnimationFrame(tick); } };
  addEventListener('resize', () => { if (canvas.clientWidth !== W) { W = canvas.clientWidth; S.s.delete(); S = surfaceFor(CK, canvas, 2); go(); } });
  return { set(n) { want = n; away = false; go(); }, clear() { away = true; t0 = performance.now(); go(); } };
}
