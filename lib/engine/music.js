// Music: the piano, its keys and its recorded notes.
import Posters from "./posters";
import { load } from "../load";

export default class Music extends Posters {
  /* ---------------- Music: the piano ---------------- */
  pno() {
    return (
      this.pw ||
      (this.pw = { show: -1, want: -1, on: new Map(), fing: new Map(), typed: new Set(), T: -1, over: false })
    );
  }

  hall() {
    if (this.hl && this.hl.sec.isConnected) return this.hl;
    const r = this.el && this.el.querySelector(".hall");
    if (!r) return null;
    const g = (c) => r.querySelector(c),
      E = this.el;
    return (this.hl = {
      sec: r,
      cv: g(".p-film"),
      first: g(".p-first"),
      keys: g(".p-keys"),
      tools: g(".p-tools"),
      lines: E.getElementsByClassName("p-line"),
      bars: E.getElementsByClassName("p-bar"),
    });
  }

  scene(sc) {
    const R = this.cfg.page.piano,
      p = sc - R.y,
      A = R.at;
    if (this.calm()) return p < (A[0] + A[2]) / 2 ? R.title : p < A[3] + 60 ? R.play : R.last;
    return p < A[1]
      ? R.title * this.seg(p, R.lead, A[0])
      : p < A[2]
        ? R.title + (R.play - R.title) * this.seg(p, A[1], A[2])
        : p < A[3]
          ? R.play
          : R.play + (R.last - R.play) * this.seg(p, A[3], A[4]);
  }

  async tape3() {
    if (this.tq) return;
    const R = this.cfg.page.piano,
      F = (this.tq = { raw: [], bmp: new Map(), wait: new Set(), low: null }),
      calm = this.calm(),
      get = load;
    const im = new Image();
    im.onload = () => {
      F.low = im;
      F.fresh = true;
      this.nudge3();
    };
    im.src = R.low;
    const film = async () => {
      for (const u of calm ? [R.title, R.last].map((k) => R.packs[Math.floor(k / R.per)]) : R.packs) {
        try {
          const j = await get(u);
          Object.keys(j).forEach((k) => {
            F.raw[+k] = j[k];
          });
          F.fresh = true;
          this.nudge3();
        } catch (e) {}
      }
    };
    const light = async () => {
      try {
        const j = await get(R.lights),
          g = {};
        g.r = j.r;
        await Promise.all(
          ["a", "b", "p", "m"].map(async (k) => {
            const b = await createImageBitmap(j[k]);
            g[k] = k === "p" ? b : await createImageBitmap(this.dye(b, k === "m"));
          }),
        );
        F.g = g;
        F.fresh = true;
        this.nudge3();
      } catch (e) {}
    };
    try {
      F.raw[R.play] = await (await fetch(R.still)).blob();
      F.fresh = true;
    } catch (e) {}
    await Promise.all([film(), light().then(() => this.tones())]);
  }

  nudge3() {
    if (!this.calm() || this.nd) return;
    this.nd = requestAnimationFrame(() => {
      this.nd = 0;
      if (this.el && this.top() + this.cfg.H > this.cfg.page.piano.y - 80) this.pianoFlow(this.top());
    });
  }

  /* the light is kept in grey and coloured here, so it stays sharp */
  dye(b, clear) {
    const T = this.cfg.page.piano.tint,
      c = document.createElement("canvas");
    c.width = b.width;
    c.height = b.height;
    const x = c.getContext("2d");
    x.drawImage(b, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height),
      a = d.data,
      G = [],
      B = [];
    for (let v = 0; v < 256; v++) {
      const i = Math.min(30, v >> 3),
        u = (v - i * 8) / 8;
      G[v] = T[0][i] + (T[0][i + 1] - T[0][i]) * u;
      B[v] = T[1][i] + (T[1][i + 1] - T[1][i]) * u;
    }
    for (let i = 0; i < a.length; i += 4) {
      const v = a[i];
      if (clear) a[i + 3] = v;
      else {
        a[i + 1] = G[v];
        a[i + 2] = B[v];
      }
    }
    x.putImageData(d, 0, 0);
    return c;
  }

  ready3(i, dir) {
    const F = this.tq,
      n = this.cfg.page.piano.n,
      want = [i],
      add = (k) => {
        if (k >= 0 && k < n) want.push(k);
      };
    for (let d = 1; d < 9; d++) {
      add(i + dir * d);
      if (d < 4) add(i - dir * d);
    }
    F.keep = want;
    want
      .filter((k) => F.raw[k] && !F.bmp.has(k) && !F.wait.has(k))
      .slice(0, Math.max(0, 5 - F.wait.size))
      .forEach((k) => {
        F.wait.add(k);
        createImageBitmap(F.raw[k])
          .then((b) => {
            F.wait.delete(k);
            F.bmp.set(k, b);
            F.fresh = true;
            this.nudge3();
            if (F.bmp.size > 18)
              for (const q of F.bmp.keys())
                if (!F.keep.includes(q) && q !== k) {
                  F.bmp.get(q).close();
                  F.bmp.delete(q);
                  break;
                }
          })
          .catch(() => F.wait.delete(k));
      });
  }

  /* in a window of another shape the keys stay just above the controls, and the last picture meets the flower's first */
  cast(T) {
    const { z, u, h } = this.props.fit,
      R = this.cfg.page.piano,
      s = z.music + (z.contact - z.music) * this.seg(T, R.play, R.last - 2),
      near = this.seg(T, R.title + 8, R.play) * (1 - this.seg(T, R.play, R.last - 6)),
      up = (R.box[1] + R.box[3] - h / 2) * (u - s) * near * near * (3 - 2 * near),
      way = s === 1 && !up ? "none" : `translateY(${up.toFixed(2)}px) scale(${s.toFixed(5)})`;
    for (const e of this.el.querySelectorAll(".cover.music")) if (e.__way !== way) e.style.transform = e.__way = way;
  }

  pianoFlow(sc) {
    const Y = this.pno(),
      B = this.hall(),
      m = this.model(),
      C = this.cfg,
      R = C.page.piano,
      calm = this.calm(),
      now = performance.now();
    if (!B) return;
    const F = this.tq,
      T = this.scene(calm || m.sy === undefined ? sc : m.sy),
      want = Math.round(T),
      at = want === R.play;
    this.cast(T);
    if (F) this.ready3(want, want >= Y.want ? 1 : -1);
    if (this.band2) this.follow(now);
    this.ring(now, calm);
    const moved = want !== Y.want;
    Y.want = want;
    let show = Y.show;
    if (F && (moved || F.fresh)) {
      const has = (i) => F.bmp.has(i);
      if (has(want)) show = want;
      else {
        let best = -1;
        for (let d = 1; d < 4 && best < 0; d++) best = has(want - d) ? want - d : has(want + d) ? want + d : -1;
        show = best >= 0 ? best : F.low ? want : Y.show;
      }
    }
    const b = F && F.bmp.get(show),
      busy = at && show === R.play && b && F.g && Y.on.size > 0;
    let drew = false;
    /* a slow machine drops the trembling and keeps the light */
    if (busy && Y.busy) {
      Y.ms = (Y.ms || 16) * 0.95 + Math.min(80, now - Y.last) * 0.05;
      if (Y.ms > 27) Y.lean = true;
    } else if (!busy) {
      Y.ms = 16;
      Y.lean = false;
    }
    Y.last = now;
    if (F && (show !== Y.show || F.fresh || Y.soft || busy || Y.busy) && (b || F.low) && show >= 0) {
      const X = B.cv.getContext("2d");
      if (b) X.drawImage(b, 0, 0, B.cv.width, B.cv.height);
      else {
        const [w, h, n] = R.cell;
        X.drawImage(F.low, (show % n) * w, Math.floor(show / n) * h, w, h, 0, 0, B.cv.width, B.cv.height);
      }
      Y.soft = !b;
      if (busy) this.glowing(X, now, calm);
      if (B.first && !Y.soft) {
        B.first.remove();
        B.first = null;
      }
      drew = true;
      Y.show = show;
    }
    Y.busy = busy;
    if (F) F.fresh = false;
    if (T !== Y.T || Y.n !== B.lines.length) {
      Y.T = T;
      Y.n = B.lines.length;
      const a = calm
          ? want === R.title
            ? 1
            : 0
          : this.seg(T, R.title - 9, R.title - 3) * (1 - this.seg(T, R.title + 2, R.title + 8)),
        z = calm ? (at ? 1 : 0) : this.seg(T, R.play - 4, R.play) * (1 - this.seg(T, R.play, R.play + 4));
      for (const e of B.lines) e.style.opacity = a.toFixed(2);
      for (const e of B.bars) e.style.opacity = z.toFixed(2);
      const v = z > 0.6 ? "visible" : "hidden";
      if (B.tools.style.visibility !== v) {
        B.tools.style.visibility = v;
        B.keys.style.visibility = v;
        if (v === "hidden") {
          Y.over = false;
          this.lift3();
        }
      }
    }
    if (at && (Y.over || B.tools.matches(":hover"))) m.mac = true;
    if (m.near && !m.mac) {
      const c = this.el.querySelector(".p-film2");
      if (c && (drew || !c.__on) && !(busy && (Y.odd = !Y.odd))) {
        c.__on = true;
        c.getContext("2d").drawImage(B.cv, 0, 0, c.width, c.height);
      }
    }
    if (at && !Y.waved && F && F.g && !calm && !this.trip) {
      Y.waved = true;
      for (let n = R.wave[0]; n < R.wave[1]; n++)
        this.later(
          () => {
            if (!Y.on.has(n)) Y.on.set(n, { t0: performance.now(), v: 0.62, tau: 300, down: 0, soft: true });
          },
          200 + (n - R.wave[0]) * 15,
        );
    }
    if (this.band2 && (sc < R.y + R.at[1] - 250 || sc > R.y + R.at[4] + 200)) this.hush2();
  }

  /* every note that is sounding: how bright its strings are and how far its key is down */
  ring(now, calm) {
    const Y = this.pno();
    for (const [n, a] of Y.on) {
      if (a.up && now >= a.up) {
        a.up = 0;
        a.hold = false;
      }
      if (a.end && now >= a.end) {
        a.end = 0;
        a.rel = now;
      }
      const d = a.hold ? 1 : 0;
      a.down = calm ? d : a.down + (d - a.down) * (a.hold ? 0.55 : 0.28);
      if (Math.abs(d - a.down) < 0.02) a.down = d;
      a.b = a.v * Math.exp(-(now - a.t0) / a.tau) * (a.rel ? Math.exp(-(now - a.rel) / a.fade) : 1);
      if (a.b < 0.02 && !a.hold && a.down === 0) Y.on.delete(n);
    }
  }

  glowing(X, now, calm) {
    const Y = this.pno(),
      R = this.cfg.page.piano,
      g = this.tq.g,
      W = X.canvas.width,
      H = X.canvas.height,
      put = (r) => X.drawImage(g[r[0]], r[1], r[2], r[3], r[4], r[5], r[6], r[3] * r[7], r[4] * r[7]);
    X.save();
    for (const dark of [false, true])
      for (const [n, a] of Y.on)
        if (R.keys[n][1] === dark && a.down > 0.03 && g.r.press[n]) {
          X.globalAlpha = Math.min(1, a.down * 1.15);
          put(g.r.press[n]);
        }
    /* everything soft is drawn small, then laid over in one go */
    const o = Y.off || (Y.off = document.createElement("canvas")),
      s = 0.5,
      w0 = Math.ceil(W * s),
      h0 = Math.ceil(H * s);
    if (o.width !== w0 || o.height !== h0) {
      o.width = w0;
      o.height = h0;
    }
    const Q = o.getContext("2d");
    Q.globalCompositeOperation = "source-over";
    Q.globalAlpha = 1;
    Q.clearRect(0, 0, w0, h0);
    Q.globalCompositeOperation = "lighter";
    let x0 = w0,
      x1 = 0,
      y0 = h0,
      y1 = 0;
    const grow = (a, b, c, d) => {
      x0 = Math.min(x0, a);
      x1 = Math.max(x1, c);
      y0 = Math.min(y0, b);
      y1 = Math.max(y1, d);
    };
    /* the strings tremble: a thin blur either side of the wire, only where the wire can be seen */
    let any = false;
    if (!calm && !Y.lean)
      for (const [n, a] of Y.on) {
        const p = R.wire[n];
        if (a.b <= 0.12 || a.soft || !p) continue;
        any = true;
        const w = R.sway * (1.25 - n / 88) * Math.min(1, a.b) * (w0 / R.fw),
          N = p.length - 1,
          side = (k, z) => [p[k][0] * w0 + Math.sin((Math.PI * k) / N) * w * z, p[k][1] * h0],
          draw = (z0, z1, al) => {
            Q.fillStyle = `rgba(255,44,62,${al})`;
            Q.beginPath();
            for (let k = 0; k <= N; k++) {
              const [x, y] = side(k, z0);
              k ? Q.lineTo(x, y) : Q.moveTo(x, y);
            }
            for (let k = N; k >= 0; k--) {
              const [x, y] = side(k, z1);
              Q.lineTo(x, y);
            }
            Q.fill();
          };
        draw(-1, 1, 0.2 * a.b);
        const f = Math.sin(now / (9 + (88 - n) * 0.12));
        draw(f - 0.16, f + 0.16, 0.42 * a.b);
      }
    if (any) {
      const h = Math.ceil(h0 * R.deep);
      Q.globalCompositeOperation = "destination-in";
      Q.drawImage(g.m, 0, 0, w0, h);
      Q.globalCompositeOperation = "lighter";
      grow(0, 0, w0, h);
    }
    /* the soft glow is kept at a quarter of the size, so it is added up at that size first */
    const e = Y.dim || (Y.dim = document.createElement("canvas")),
      z = 0.25,
      w1 = Math.ceil(W * z),
      h1 = Math.ceil(H * z);
    if (e.width !== w1 || e.height !== h1) {
      e.width = w1;
      e.height = h1;
    }
    const E = e.getContext("2d");
    E.globalCompositeOperation = "source-over";
    E.globalAlpha = 1;
    E.clearRect(0, 0, w1, h1);
    E.globalCompositeOperation = "lighter";
    let a0 = w1,
      a1 = 0,
      b0 = h1,
      b1 = 0;
    const soft = (L, al) => {
      E.globalAlpha = al;
      for (const r of L)
        if (r[7] > 1) {
          const x = r[5] * z,
            y = r[6] * z;
          E.drawImage(g[r[0]], r[1], r[2], r[3], r[4], x, y, r[3], r[4]);
          a0 = Math.min(a0, x);
          a1 = Math.max(a1, x + r[3]);
          b0 = Math.min(b0, y);
          b1 = Math.max(b1, y + r[4]);
        }
    };
    for (const [n, a] of Y.on) {
      if (a.down > 0.03) soft(g.r.halo[n], Math.min(1, a.down) * Math.min(1, 0.55 + a.b * 0.5));
      if (a.b > 0.02) soft(g.r.glow[n], Math.min(1, a.b));
    }
    a0 = Math.max(0, Math.floor(a0) - 1);
    b0 = Math.max(0, Math.floor(b0) - 1);
    a1 = Math.min(w1, Math.ceil(a1) + 1);
    b1 = Math.min(h1, Math.ceil(b1) + 1);
    if (a1 > a0 && b1 > b0) {
      const t = s / z;
      Q.globalAlpha = 1;
      Q.drawImage(e, a0, b0, a1 - a0, b1 - b0, a0 * t, b0 * t, (a1 - a0) * t, (b1 - b0) * t);
      grow(a0 * t, b0 * t, a1 * t, b1 * t);
    }
    X.globalCompositeOperation = "lighter";
    X.globalAlpha = 1;
    x0 = Math.max(0, Math.floor(x0));
    y0 = Math.max(0, Math.floor(y0));
    const w = Math.min(w0, Math.ceil(x1)) - x0,
      h = Math.min(h0, Math.ceil(y1)) - y0;
    if (w > 0 && h > 0) X.drawImage(o, x0, y0, w, h, x0 / s, y0 / s, w / s, h / s);
    /* and the sharp parts at their own size */
    const fine = (L, al) => {
      X.globalAlpha = al;
      for (const r of L) if (r[7] === 1) put(r);
    };
    for (const [n, a] of Y.on) {
      if (a.down > 0.03) fine(g.r.halo[n], Math.min(1, a.down) * Math.min(1, 0.55 + a.b * 0.5));
      if (a.b > 0.02) fine(g.r.glow[n], Math.min(1, a.b));
    }
    X.restore();
  }

  /* the sound: a real grand, recorded note by note */
  async tones() {
    if (this.tn) return this.tn;
    const T = (this.tn = { buf: new Map() }),
      O = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!O) return T;
    const oc = new O(2, 1, 32000);
    for (const u of this.cfg.page.piano.tones) {
      try {
        const j = await load(u);
        await Promise.all(
          Object.keys(j).map(async (k) => {
            const q = await oc.decodeAudioData(await j[k].arrayBuffer()),
              d = q.getChannelData(0);
            let i = 0;
            while (i < 9600 && Math.abs(d[i]) < 0.006) i++;
            T.buf.set(+k, { q, at: Math.max(0, i / q.sampleRate - 0.003) });
          }),
        );
        T.some = true;
      } catch (e) {}
    }
    T.all = true;
    return T;
  }

  desk() {
    if (this.dk) return this.dk;
    this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)();
    const ac = this.ac,
      main = ac.createGain(),
      sq = ac.createDynamicsCompressor(),
      top = ac.createDynamicsCompressor(),
      wet = ac.createGain(),
      cv = ac.createConvolver(),
      n = Math.floor(ac.sampleRate * 1.9),
      ir = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      let l = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n;
        l += (Math.random() * 2 - 1 - l) * (0.5 - 0.36 * t);
        d[i] = l * Math.pow(1 - t, 2.6) * (i < 700 ? i / 700 : 1);
      }
    }
    cv.buffer = ir;
    main.gain.value = 1.6;
    wet.gain.value = 0.3;
    sq.threshold.value = -14;
    sq.ratio.value = 3;
    sq.attack.value = 0.006;
    sq.release.value = 0.22;
    main.connect(sq);
    main.connect(cv);
    cv.connect(wet);
    wet.connect(sq);
    top.threshold.value = -5;
    top.knee.value = 3;
    top.ratio.value = 20;
    top.attack.value = 0.001;
    top.release.value = 0.12;
    sq.connect(top);
    top.connect(ac.destination);
    return (this.dk = { main });
  }

  note(n, v, t, off, out) {
    const ac = this.ac,
      T = this.tn,
      k0 = n + 21,
      g = ac.createGain(),
      f = ac.createBiquadFilter(),
      vol = 0.16 + 0.95 * v * v;
    let best = null;
    if (T) for (const k of T.buf.keys()) if (best === null || Math.abs(k - k0) < Math.abs(best - k0)) best = k;
    f.type = "lowpass";
    f.frequency.value = Math.min(15000, 900 + 9500 * v * v + 26 * k0);
    g.gain.setValueAtTime(vol, t);
    f.connect(g);
    g.connect(out || this.desk().main);
    let s;
    if (best !== null && Math.abs(best - k0) < 7) {
      s = ac.createBufferSource();
      const q = T.buf.get(best);
      s.buffer = q.q;
      s.playbackRate.value = Math.pow(2, (k0 - best) / 12);
      s.connect(f);
      s.start(t, q.at);
    } else {
      s = ac.createOscillator();
      s.type = "triangle";
      s.frequency.value = 440 * Math.pow(2, (k0 - 69) / 12);
      s.connect(f);
      g.gain.setTargetAtTime(0, t + 0.01, 0.5 + (88 - n) * 0.012);
      s.start(t);
      s.stop(t + 4);
    }
    const h = {
      s,
      g,
      stop: (at, k) => {
        try {
          g.gain.setTargetAtTime(0, at, k);
          s.stop(at + k * 7);
        } catch (e) {}
      },
    };
    if (off) h.stop(off, 0.11);
    return h;
  }

  strike3(n, v, o) {
    const Y = this.pno(),
      a = Y.on.get(n) || { down: 0 },
      now = performance.now();
    Object.assign(
      a,
      {
        t0: now,
        v: 0.68 + 0.55 * v,
        tau: 900 + (88 - n) * 52,
        rel: 0,
        fade: 420,
        hold: true,
        up: 0,
        end: 0,
        soft: false,
      },
      o,
    );
    Y.on.set(n, a);
    this.awake();
    return a;
  }

  hit(n, v) {
    const Y = this.pno();
    if (n < 0) return;
    const old = Y.on.get(n);
    if (old && old.h) {
      old.h.stop(this.ac.currentTime, 0.05);
      old.h = null;
    }
    const a = this.strike3(n, v);
    try {
      this.desk();
      const ac = this.ac,
        go = () => {
          if (Y.on.get(n) === a) a.h = this.note(n, v, ac.currentTime + 0.002);
        };
      if (ac.state === "running") go();
      else {
        Y.late = go;
        ac.resume().then(() => {
          if (Y.late === go) {
            Y.late = null;
            go();
          }
        });
      }
    } catch (e) {}
    if (!this.w().played) this.put({ played: true });
  }

  free3(n) {
    const Y = this.pno(),
      a = Y.on.get(n);
    if (!a || Y.typed.has(n) || [...Y.fing.values()].includes(n)) return;
    a.hold = false;
    a.rel = performance.now();
    a.fade = 1500;
    if (a.h) {
      a.h.stop(this.ac.currentTime, 0.85);
      a.h = null;
    }
  }

  lift3() {
    const Y = this.pno(),
      L = [...Y.fing.values(), ...Y.typed];
    Y.fing.clear();
    Y.typed.clear();
    L.forEach((n) => this.free3(n));
  }

  /* without the usual motion loop the page still has to follow the notes */
  awake() {
    if (!this.calm() || this.lp) return;
    const k = () => {
      const Y = this.pno();
      this.pianoFlow(this.top());
      if (Y.on.size || this.band2 || Y.busy) this.lp = requestAnimationFrame(k);
      else this.lp = 0;
    };
    this.lp = requestAnimationFrame(k);
  }

  /* which key is under the finger: the black ones lie on top */
  under(e) {
    const R = this.cfg.page.piano,
      r = this.hall().keys.getBoundingClientRect(),
      X = R.box,
      x = X[0] + ((e.clientX - r.left) / r.width) * X[2],
      y = X[1] + ((e.clientY - r.top) / r.height) * X[3],
      K = R.keys;
    const span = (q) => {
      const [x0, x1, y0, y1, a0, a1] = q;
      if (y < y0 || y > y1) return null;
      const u = (y - y0) / (y1 - y0),
        l = x0 + (a0 - x0) * u,
        h = x1 + (a1 - x1) * u;
      return x >= l && x < h ? u : null;
    };
    for (const dark of [true, false])
      for (let n = 0; n < 88; n++)
        if (K[n][1] === dark) {
          const u = span(K[n][0]);
          if (u !== null) return [n, u];
        }
    return [-1, 0];
  }

  press3 = (e) => {
    if (e.button) return;
    const Y = this.pno(),
      [n, u] = this.under(e);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (x) {}
    if (e.pointerType === "mouse") {
      e.preventDefault();
      e.currentTarget.classList.add("byhand");
      e.currentTarget.focus({ preventScroll: true });
    }
    if (n < 0) return;
    Y.fing.set(e.pointerId, n);
    this.hit(n, 0.42 + 0.34 * u);
  };

  slide3 = (e) => {
    const Y = this.pno();
    Y.over = e.pointerType === "mouse";
    if (!Y.fing.has(e.pointerId)) return;
    const was = Y.fing.get(e.pointerId),
      [n, u] = this.under(e);
    if (n === was) return;
    Y.fing.set(e.pointerId, n);
    if (was >= 0) this.free3(was);
    if (n >= 0) this.hit(n, 0.4 + 0.28 * u);
  };

  raise3 = (e) => {
    const Y = this.pno(),
      n = Y.fing.get(e.pointerId);
    if (Y.late && this.ac && this.ac.state !== "running") {
      const go = Y.late;
      this.ac.resume().then(() => {
        if (Y.late === go) {
          Y.late = null;
          go();
        }
      });
    }
    if (n === undefined) return;
    Y.fing.delete(e.pointerId);
    if (n >= 0) this.free3(n);
  };

  hover3 = (e) => {
    this.pno().over = e.pointerType === "mouse";
  };

  away3 = () => {
    const Y = this.pno();
    Y.over = false;
  };

  type3 = (e) => {
    const n = "KeyA KeyW KeyS KeyE KeyD KeyF KeyT KeyG KeyY KeyH KeyU KeyJ KeyK KeyO KeyL KeyP Semicolon Quote"
      .split(" ")
      .indexOf(e.code);
    if (n < 0 || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    e.stopPropagation();
    const Y = this.pno();
    if (e.type === "keyup") {
      Y.typed.delete(39 + n);
      this.free3(39 + n);
    } else if (!e.repeat && !Y.typed.has(39 + n)) {
      Y.typed.add(39 + n);
      this.hit(39 + n, 0.62);
    }
  };

  blur3 = (e) => {
    if (e && e.currentTarget) e.currentTarget.classList.remove("byhand");
    this.lift3();
  };

  /* it can play by itself */
  sing = async () => {
    if (this.w().song) {
      this.hush2();
      return;
    }
    this.put({ song: 1, played: true });
    try {
      this.desk();
      const ac = this.ac,
        S = this.cfg.page.piano.song;
      if (ac.state !== "running") await ac.resume();
      await this.tones();
      for (let i = 0; i < 200 && !this.tn.all; i++) await new Promise((r) => setTimeout(r, 50));
      if (this.w().song !== 1) return;
      const out = ac.createGain(),
        t = ac.currentTime + 0.25;
      out.connect(this.desk().main);
      this.band2 = { out, t, i: 0, h: S.map((q) => this.note(q[1], q[3], t + q[0], t + q[4], out)) };
      this.put({ song: 2 });
      this.awake();
    } catch (e) {
      this.put({ song: 0 });
    }
  };

  follow(now) {
    const Z = this.band2,
      S = this.cfg.page.piano.song,
      c = this.ac.currentTime - Z.t;
    while (Z.i < S.length && S[Z.i][0] <= c) {
      const q = S[Z.i++],
        late = (c - q[0]) * 1000;
      if (q[4] <= c) continue;
      const a = this.strike3(q[1], q[3], {
        up: Math.max(now + 40, now - late + q[2] * 1000),
        end: now - late + (q[4] - q[0]) * 1000,
        fade: 260,
      });
      a.t0 = now - late;
      a.h = null;
    }
    if (Z.i >= S.length && c > S[S.length - 1][4] + 0.3) {
      this.band2 = null;
      this.put({ song: 0 });
    }
  }

  hush2() {
    const Z = this.band2,
      Y = this.pno();
    this.band2 = null;
    if (Z) {
      const t = this.ac.currentTime;
      Z.out.gain.setTargetAtTime(0, t, 0.12);
      Z.h.forEach((h) => {
        try {
          h.s.stop(t + 0.9);
        } catch (e) {}
      });
      const now = performance.now();
      for (const a of Y.on.values())
        if (a.up || a.end) {
          a.up = 0;
          a.end = 0;
          a.hold = false;
          a.rel = now;
          a.fade = 200;
        }
    }
    this.put({ song: 0 });
  }

  music(sc) {
    const w = this.w(),
      P = this.cfg.page,
      R = P.piano,
      C = this.cfg,
      m = this.model();
    return {
      sing: this.sing,
      singSay: w.song === 2 ? "Stop" : w.song === 1 ? "Getting ready" : "Play Amazing Grace",
      isSong: !!w.song,
      noSong: !w.song,
      press3: this.press3,
      slide3: this.slide3,
      raise3: this.raise3,
      hover3: this.hover3,
      away3: this.away3,
      type3: this.type3,
      blur3: this.blur3,
      pnHint: w.played ? R.hint[1] : R.hint[0],
      abcOn: w.played ? 1 : 0,
      hall2: sc + C.H > R.y - 100 && !m.mac,
      hallY: `translateY(${Math.max(R.y, Math.min(sc, R.y + R.h - C.H)).toFixed(1)}px)`,
    };
  }
}
