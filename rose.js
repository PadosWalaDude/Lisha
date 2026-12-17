/*
    const rose = RoseBloom.start(document.getElementById('rose'));
    rose.stop();      // pause
    rose.restart();   // grow it again from the seed
*/
(function (global) {
  const W = 1080, H = 1920, CW = 10, CH = 18, C = 108, R = 107, N = R * C;
  const RAMP = " .-`':~,_^;!+*=r/\\)(c?|l><it][sfjz7v1}{xInuyoe%aw$GmO#&08DHKQRBW@NM";
  const NG = RAMP.length;
  const FONT = '16px Consolas, "DejaVu Sans Mono", Menlo, "Courier New", monospace';

  function mulberry(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const ss = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };

  const rnd = mulberry(7);
  const NT = [];
  for (let k = 0; k < 48; k++) { const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = rnd(); NT.push(a); }

  const XG = new Float32Array(N), YG = new Float32Array(N);
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { XG[r * C + c] = (c + 0.5) * CW; YG[r * C + c] = (r + 0.5) * CH; }

  // ---------- stem geometry ----------
  const BASE = 1405;
  const tipY = t => { const x = ss(0.8, 6.2, t); return BASE - 445 * (1 - Math.pow(1 - x, 2.2)); };
  const stemX = (Y, t) => 540 + 30 * Math.sin((Y - BASE) / 230) + 9 * Math.sin(t * 0.9) * (BASE - Y) / 450;

  // ---------- frame state ----------
  const CH_ = new Uint8Array(N);                 
  const CHR = new Array(N);                     
  const CR = new Float32Array(N), CG = new Float32Array(N), CB = new Float32Array(N);
  const mask = new Uint8Array(N), shade = new Float32Array(N);
  const f1 = new Float32Array(N), f2 = new Float32Array(N);

  function edgeChars(m) {
    for (let i = 0; i < N; i++) f1[i] = m[i];
    for (let pass = 0; pass < 2; pass++) {
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const i = r * C + c;
        const u = f1[r > 0 ? i - C : i], d = f1[r < R - 1 ? i + C : i];
        const l = f1[c > 0 ? i - 1 : i], rr = f1[c < C - 1 ? i + 1 : i];
        f2[i] = (u + d + l + rr + f1[i]) / 5;
      }
      f1.set(f2);
    }
    const out = new Array(N);
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const i = r * C + c;
      if (!m[i]) continue;
      const up = r > 0 ? m[i - C] : 0, dn = r < R - 1 ? m[i + C] : 0;
      const lf = c > 0 ? m[i - 1] : 0, rt = c < C - 1 ? m[i + 1] : 0;
      if (up && dn && lf && rt) continue;           // interior cell
      const gy = (r === 0 ? f1[i + C] - f1[i] : r === R - 1 ? f1[i] - f1[i - C] : (f1[i + C] - f1[i - C]) / 2);
      const gx = (c === 0 ? f1[i + 1] - f1[i] : c === C - 1 ? f1[i] - f1[i - 1] : (f1[i + 1] - f1[i - 1]) / 2);
      const nx = -gx / CW, ny = -gy / CH, a = Math.abs(nx), b = Math.abs(ny);
      let ch = nx * ny < 0 ? '\\' : '/';
      if (a > 2.4 * b) ch = '|';
      else if (b > 2.4 * a) ch = ny > 0 ? '_' : '-';
      out[i] = ch;
    }
    return out;
  }

  function paint(lo, hi, edgeCol, nz, useEdge) {
    const e = useEdge ? edgeChars(mask) : null;
    for (let i = 0; i < N; i++) {
      if (!mask[i]) continue;
      const s = clamp(shade[i], 0, 1);
      const g = clamp(shade[i] + (nz[i] - 0.5) * 0.35, 0, 0.999);
      let ch = RAMP[Math.floor(g * NG)];
      let r = lo[0] + (hi[0] - lo[0]) * s, gg = lo[1] + (hi[1] - lo[1]) * s, b = lo[2] + (hi[2] - lo[2]) * s;
      if (e && e[i]) { ch = e[i]; if (edgeCol) { r = edgeCol[0]; gg = edgeCol[1]; b = edgeCol[2]; } }
      CHR[i] = ch; CR[i] = r; CG[i] = gg; CB[i] = b;
    }
  }

  function leaf(ax, ay, dx, dy, length, width, g, bend) {
    mask.fill(0);
    if (g <= 0.03) return;
    const L = Math.max(length * g, 1), dl = Math.hypot(dx, dy); dx /= dl; dy /= dl;
    const px = -dy, py = dx;
    for (let i = 0; i < N; i++) {
      const rx = XG[i] - ax, ry = YG[i] - ay;
      const aa = (rx * dx + ry * dy) / L;
      if (aa <= 0 || aa >= 1) continue;
      const perp2 = rx * px + ry * py - bend * L * aa * aa;
      const hw = 0.5 * width * g * Math.pow(Math.max(Math.sin(Math.PI * aa), 0), 0.8);
      if (Math.abs(perp2) < hw) {
        mask[i] = 1;
        shade[i] = clamp(0.35 + 0.5 * (1 - Math.abs(perp2) / Math.max(hw, 1)) + 0.1 * Math.sin(aa * Math.PI), 0, 1);
      }
    }
  }

  const GREEN_STEM = [[8, 130, 45], [130, 255, 160]];
  const GREEN_LEAF = [[6, 110, 38], [70, 235, 100]];
  const PETAL = [[130, 10, 30], [255, 75, 100]];

  function build(t) {
    t = Math.max(0, t);
    CHR.fill('');
    const nz = NT[Math.floor(t * 9) % 48], nz2 = NT[(Math.floor(t * 9) + 17) % 48];
    const tip = tipY(t);

    // seed
    if (t < 2.2) {
      const rad = 20 + 6 * Math.sin(t * 7);
      for (let i = 0; i < N; i++) {
        const dx = XG[i] - 540, dy = (YG[i] - BASE) * 0.6;
        mask[i] = dx * dx + dy * dy < rad * rad ? 1 : 0; shade[i] = 0.9;
      }
      paint([40, 200, 90], [220, 255, 230], null, nz, false);
    }

    // stem
    for (let i = 0; i < N; i++) {
      const Y = YG[i], xc = stemX(Y, t), hw = 16 + 6 * clamp((Y - 1200) / 200, 0, 1);
      const d = Math.abs(XG[i] - xc);
      mask[i] = (d < hw && Y >= tip && Y <= BASE) ? 1 : 0;
      shade[i] = 0.3 + 0.55 * (1 - d / hw);
    }
    paint(GREEN_STEM[0], GREEN_STEM[1], [90, 255, 130], nz2, true);
    for (let i = 0; i < N; i++) {
      if (!mask[i]) continue;
      const g = clamp(1 - (YG[i] - tip) / 70, 0, 1) * 0.7;
      if (g > 0) { CR[i] = CR[i] * (1 - g) + g * 217; CG[i] = CG[i] * (1 - g) + g * 255; CB[i] = CB[i] * (1 - g) + g * 230; }
    }

    // green leafs
    const leaves = [
      [1290, -0.92, -0.30, 330, 120, 3.4, 7.2, 0.20],
      [1150, 0.92, -0.34, 280, 105, 4.6, 8.0, -0.18],
      [1040, -0.85, -0.45, 170, 55, 5.6, 9.0, 0.22],
    ];
    for (const [ay, dx, dy, ln, wd, t0, t1, bend] of leaves) {
      const g = ss(t0, t1, t) * (tip < ay - 20 ? 1 : 0);
      leaf(stemX(ay, t), ay, dx, dy, ln, wd, g, bend);
      paint(GREEN_LEAF[0], GREEN_LEAF[1], [60, 240, 95], nz, true);
    }

    // petals or smth
    const sb = ss(2.6, 6.6, t), o = ss(7.0, 15.0, t);
    if (sb > 0.03) {
      const ph = t * 0.9, Wm = sb * (70 + 270 * o), Hh = sb * (190 + 200 * o);
      const cx = stemX(tip, t), yb = tip + 25;
      for (const sx of [-0.85, 0.85]) {
        leaf(cx, yb + 12, sx, 0.5, 170, 34, ss(5.5, 9.5, t) * sb, 0.25 * (sx > 0 ? 1 : -1));
        paint(GREEN_LEAF[0], GREEN_LEAF[1], [60, 240, 95], nz, true);
      }
      const flares = [[1, 0.34, 0.15, 0.80], [-1, 0.22, 0.12, 0.85]];
      const r1a = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const X = XG[i], Y = YG[i];
        const s_ = (yb - Y) / Hh;
        const scal = s_ > 0.75 ? 0.04 * Math.sin((X - cx) / Math.max(Wm, 1) * 14 + t * 0.4) : 0;
        const se = s_ + scal, r0 = 0.58;
        const k = se < r0 ? (se - r0) / r0 : (se - r0) / (1 - r0);
        const hwb = Wm * Math.sqrt(clamp(1 - k * k, 0, 1));
        let m = se >= 0 && se <= 1 && Math.abs(X - cx) < hwb;
        if (!m && o > 0.25) {
          for (const [sgn, ar, br, off] of flares) {
            const lcx = cx + sgn * off * Wm, lcy = yb - 0.58 * Hh, tilt = -0.30 * sgn;
            const q = Math.pow((X - lcx) / (ar * Wm + 1), 2) + Math.pow((Y - lcy - tilt * (X - lcx)) / (br * Hh + 1), 2);
            if (q < 1) { m = true; break; }
          }
        }
        mask[i] = m ? 1 : 0;
        const u = (X - cx) / Math.max(Wm, 1), v = (Y - (yb - 0.6 * Hh)) / (0.5 * Hh);
        const rho = Math.sqrt(u * u + 0.8 * v * v), th = Math.atan2(v, u);
        const r1 = Math.sin(7 * rho + 2 * th + ph), r2 = Math.sin(15 * rho - 3 * th - 0.7 * ph);
        r1a[i] = r1;
        const val = 0.5 + 0.42 * r1 + 0.2 * r2;
        shade[i] = clamp(0.12 + 0.62 * val + 0.2 * clamp(s_, 0, 1) + 0.12 * u + 0.06 * Math.sin(t * 2), 0, 1);
      }
      paint(PETAL[0], PETAL[1], [255, 95, 115], nz2, true);
      for (let i = 0; i < N; i++) {
        if (!mask[i]) continue;
        if (r1a[i] > 0.93 && o > 0.2) { CHR[i] = '_'; CR[i] = 255; CG[i] = 150; CB[i] = 165; }
        else if (shade[i] > 0.82) { CR[i] = CR[i] * 0.5 + 127; CG[i] = CG[i] * 0.5 + 87; CB[i] = CB[i] * 0.5 + 95; }
      }
    }
  }

  // ---------- sparkles + dust ----------
  const TINT = [[255, 255, 255], [255, 204, 217], [204, 217, 255], [255, 153, 166]];
  let ND, NS, dx0, dy0, dsp, dph, dfr, dcol, sx, sy, ssz, sper, sph, scol;
  let VIEW = { x: 0, y: 0, w: W, h: H };           // the part of the picture that is shown
  let TRANSPARENT = false;

  // scatter dust and big sparkles
  function initScatter(v) {
    VIEW = v;
    const rs = mulberry(3), area = (v.w * v.h) / (W * H);
    ND = Math.round(160 + 260 * area); NS = Math.round(8 + 10 * area);
    dx0 = []; dy0 = []; dsp = []; dph = []; dfr = []; dcol = [];
    sx = []; sy = []; ssz = []; sper = []; sph = []; scol = [];
    for (let i = 0; i < ND; i++) {
      dx0.push(v.x + rs() * v.w); dy0.push(rs() * v.h); dsp.push(5 + rs() * 15);
      dph.push(rs()); dfr.push(0.25 + rs() * 0.65); dcol.push(TINT[Math.floor(rs() * 4)]);
    }
    for (let i = 0; i < NS; i++) {
      sx.push(v.x + 40 + rs() * (v.w - 80)); sy.push(v.y + 40 + rs() * (v.h - 80)); ssz.push(22 + rs() * 38);
      sper.push(1.6 + rs() * 2); sph.push(rs()); scol.push(TINT[[0, 1, 2][Math.floor(rs() * 3)]]);
    }
  }
  initScatter(VIEW);

  function drawOverlay(ctx, t) {
    const gf = ss(0.5, 4.0, t);
    for (let i = 0; i < ND; i++) {
      const y = VIEW.y + (((dy0[i] - dsp[i] * t) % VIEW.h) + VIEW.h) % VIEW.h;
      const x = dx0[i] + 6 * Math.sin(t * 0.5 + dph[i] * 6);
      const b = (0.2 + 0.8 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * (t * dfr[i] + dph[i]))), 2)) * gf * 0.85;
      const c = dcol[i];
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${b.toFixed(3)})`;
      ctx.fillRect(x, y, 2, 2);
    }
    const sg = ss(1.5, 5.0, t);
    ctx.lineCap = 'round';
    for (let i = 0; i < NS; i++) {
      const p = ((t / sper[i]) + sph[i]) % 1;
      const a = Math.pow(Math.sin(Math.PI * p), 4) * sg;
      const s = ssz[i] * (0.3 + 0.7 * a);
      if (s < 3) continue;
      const c = scol[i];
      for (const [dx, dy] of [[1, 0], [0, 1]]) {
        const gr = ctx.createLinearGradient(sx[i] - dx * s, sy[i] - dy * s, sx[i] + dx * s, sy[i] + dy * s);
        gr.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},0)`);
        gr.addColorStop(0.5, `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`);
        gr.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
        ctx.strokeStyle = gr; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(sx[i] - dx * s, sy[i] - dy * s); ctx.lineTo(sx[i] + dx * s, sy[i] + dy * s); ctx.stroke();
      }
    }
  }

  // ---------- drawing ----------
  function draw(ctx, t) {
    build(t);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000';
    if (TRANSPARENT) ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    else ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.restore();
    ctx.font = FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const i = r * C + c, ch = CHR[i];
      if (!ch || ch === ' ') continue;
      ctx.fillStyle = `rgb(${CR[i] | 0},${CG[i] | 0},${CB[i] | 0})`;
      ctx.fillText(ch, c * CW + CW / 2, r * CH + 14);
    }
    drawOverlay(ctx, t);
  }

  function start(canvas, opts) {
    opts = opts || {};
    const cr = opts.crop || { x: 0, y: 0, w: W, h: H };
    TRANSPARENT = !!opts.transparent;
    initScatter(cr);
    const ctx = canvas.getContext('2d');
    let t0 = performance.now() - (opts.startAt || 0) * 1000, raf = 0, running = true;

    function applyT() {
      const k = Math.min(canvas.width / cr.w, canvas.height / cr.h);
      ctx.setTransform(k, 0, 0, k, (canvas.width - cr.w * k) / 2 - cr.x * k, (canvas.height - cr.h * k) / 2 - cr.y * k);
    }
    function fit() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 360, h = canvas.clientHeight || 640;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      applyT();
    }
    function frame(now) {
      if (!running) return;
      draw(ctx, Math.max(0, (now - t0) / 1000));
      raf = requestAnimationFrame(frame);
    }
    fit();
    const ro = new ResizeObserver(() => { fit(); if (!running || opts.still) draw(ctx, opts.still ? 18 : 0); });
    ro.observe(canvas);
    if (opts.still) { running = false; draw(ctx, 18); }
    else raf = requestAnimationFrame(frame);
    return {
      stop() { running = false; cancelAnimationFrame(raf); ro.disconnect(); },
      restart() { t0 = performance.now(); if (!running) { running = true; raf = requestAnimationFrame(frame); } },
      drawAt(t) { draw(ctx, t); },  
    };
  }

  global.RoseBloom = { start };
})(window);