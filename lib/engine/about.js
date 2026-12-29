// About me: the badge, the keyboard and the lines that light up.
import Stage from "./stage";

export default class About extends Stage {
  nail() {
    const m = this.model(),
      P = this.cfg.page,
      B = P.badge;
    if (B.at) return { x: B.at[0], y: B.at[1] };
    const W = P.about,
      q = this.word(W, m.aw || W.text.split("").map((c) => this.base(c)))[B.on];
    return { x: q.x + q.w * B.fx, y: W.y + B.fy };
  }

  tag() {
    const m = this.model(),
      B = this.cfg.page.badge;
    if (!m.bd) {
      const A = this.nail();
      m.bd = {
        x: A.x + B.len * 0.86,
        y: A.y + B.len * 0.42,
        vx: 0,
        vy: 0,
        a: -0.7,
        w: 0,
        yaw: 24,
        yv: 0,
        side: 0,
        lx: 0,
        free: false,
        g: null,
        far: 0,
      };
    }
    return m.bd;
  }

  swing(sc) {
    const m = this.model(),
      C = this.cfg,
      P = C.page,
      B = P.badge,
      b = this.tag(),
      A = this.nail(),
      L = B.len,
      now = performance.now();
    if (sc + C.H < P.about.y - 40 || sc > A.y + L + B.h + 260) {
      b.at = 0;
      b.sc = undefined;
      return;
    }
    if (!b.free) {
      if (sc + C.H * 0.8 < A.y) return;
      b.free = true;
    }
    const n = Math.max(1, Math.min(6, b.at ? Math.round((now - b.at) / 8.333) : 1)),
      h = 1 / 120,
      lim = (v, k) => Math.max(-k, Math.min(k, v));
    b.at = now;
    // the page itself tugs the strap: start, stop or fling the scroll and the badge feels it
    const sv = b.sc === undefined ? 0 : (sc - b.sc) / (n * h),
      dv = lim(sv - (b.sv || 0), 5200);
    b.sc = sc;
    b.sv = sv;
    b.vy += dv * 0.085;
    b.vx += dv * 0.016 * (b.x >= A.x ? 1 : -1);
    // and so does the glass when it sweeps across
    const px = m.px,
      py = m.py + sc;
    if (!b.g && m.near && b.ox !== undefined && Math.abs(px - b.x) < B.w / 2 && py > b.y && py < b.y + B.clip + B.h)
      b.vx += lim((px - b.ox) / (n * h), 3000) * 0.035;
    b.ox = px;
    for (let i = 0; i < n; i++) {
      const G = 2600,
        l = B.h * 0.56,
        v0 = b.vx,
        c = Math.cos(b.a),
        s = Math.sin(b.a);
      let fx = 0,
        fy = G;
      if (b.g) {
        const q = b.g;
        fx = (q.px - (q.x * c - q.y * s) - b.x) * 760 - b.vx * 42;
        fy = (q.py + sc - (q.x * s + q.y * c) - b.y) * 760 - b.vy * 42;
      }
      const dx = b.x - A.x,
        dy = b.y - A.y,
        d = Math.hypot(dx, dy) || 1;
      if (d > L) {
        const ux = dx / d,
          uy = dy / d,
          T = (b.g ? 2600 : 1500) * (d - L) + 34 * (b.vx * ux + b.vy * uy);
        fx -= ux * T;
        fy -= uy * T;
      }
      b.vx = (b.vx + fx * h) * (1 - 1.35 * h);
      b.vy = (b.vy + fy * h) * (1 - 1.35 * h);
      b.x += b.vx * h;
      b.y += b.vy * h;
      b.w += (-(G / l) * Math.sin(b.a) + (lim((b.vx - v0) / h, 9000) / l) * c - 2.7 * b.w) * h;
      b.a = lim(b.a + b.w * h, 1.5);
      b.yv += ((b.side * 180 + lim(b.vx * 0.05, 34) + 4 * Math.sin(now / 1500) - b.yaw) * 62 - b.yv * 9) * h;
      b.yaw += b.yv * h;
      b.lx += (lim(-b.vx * 0.055, 46) - b.lx) * 0.09;
    }
  }

  spot(e) {
    return this.at(e);
  }

  grab = (e) => {
    const b = this.tag(),
      [px, py] = this.spot(e),
      dx = px - b.x,
      dy = py + this.top() - b.y,
      c = Math.cos(b.a),
      s = Math.sin(b.a);
    b.far = 0;
    b.from = [px, py];
    if (this.calm()) return;
    b.g = { x: dx * c + dy * s, y: dy * c - dx * s, px, py };
    b.free = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  tug = (e) => {
    const b = this.tag();
    if (!b.from) return;
    const [px, py] = this.spot(e);
    b.far = Math.max(b.far, Math.hypot(px - b.from[0], py - b.from[1]));
    if (b.g) {
      b.g.px = px;
      b.g.py = py;
    }
  };

  loose = () => {
    const b = this.tag();
    b.g = null;
    b.from = null;
  };

  turn = (e) => {
    const b = this.tag();
    if (e.detail && b.far > 7) return;
    b.side = b.side ? 0 : 1;
    b.vx += 60;
    if (this.calm()) {
      b.yaw = b.side * 180;
      this.setState({ f: this.state.f + 1 });
    }
  };

  // the keyboard: twelve tools, twelve notes
  keyb() {
    const m = this.model();
    return m.kb || (m.kb = { lv: {}, till: {}, hold: "", chord: null, sel: "", run: 0 });
  }

  want(k, now) {
    const q = this.keyb();
    return q.hold === k || (q.chord && q.chord.indexOf(k) >= 0) || (q.till[k] || 0) > now ? 1 : 0;
  }

  wake() {
    this.setState({ f: this.state.f + 1 });
  }

  strike(k, ms, soft) {
    const q = this.keyb(),
      K = this.cfg.page.kb.keys[k];
    q.till[k] = performance.now() + ms;
    if (!soft) this.tone(K.n);
    if (this.calm()) {
      this.wake();
      this.timers.push(setTimeout(() => this.wake(), ms + 30));
    }
  }

  hits() {
    if (this.hs) return this.hs;
    const K = this.cfg.page.kb,
      o = { k: {}, c: [] },
      q = () => this.keyb();
    Object.keys(K.keys).forEach((k) => {
      o.k[k] = {
        dn: (e) => {
          q().touch = e.pointerType !== "mouse";
          if (q().touch) return;
          q().hold = k;
          q().sel = k;
          this.strike(k, 120);
        },
        up: () => {
          q().hold = "";
          if (this.calm()) this.wake();
        },
        en: (e) => {
          q().sel = k;
          if (e.buttons && q().hold) {
            q().hold = k;
            this.strike(k, 120);
          } else if (this.calm()) this.wake();
        },
        fo: () => {
          q().sel = k;
          this.wake();
        },
        ck: (e) => {
          if (e.detail === 0 || q().touch) {
            q().sel = k;
            this.strike(k, 230);
          }
        },
      };
    });
    K.caps.forEach((c, i) => {
      o.c[i] = {
        en: () => {
          q().chord = c.keys;
          q().sel = i;
          if (this.calm()) this.wake();
        },
        lv: () => {
          q().chord = null;
          if (this.calm()) this.wake();
        },
        ck: () => {
          q().sel = i;
          c.keys.forEach((k, j) => this.timers.push(setTimeout(() => this.strike(k, 520), j * 60)));
        },
      };
    });
    return (this.hs = o);
  }

  keysFlow(sc) {
    if (this.calm()) return;
    const C = this.cfg,
      K = C.page.kb,
      q = this.keyb(),
      now = performance.now(),
      ks = Object.keys(K.keys);
    if (sc + C.H < K.y - 200 || sc > K.y + K.h + 200) {
      q.hold = "";
      return;
    }
    // the first time it comes into view somebody runs a finger along it, without a sound
    if (!q.run && sc + C.H * 0.62 > K.y) {
      q.run = now;
    }
    if (q.run > 1) {
      const i = Math.floor((now - q.run) / 75);
      if (i < 12) {
        const k = ks.find((s) => K.keys[s].n === i);
        if (k && !q.hold) {
          q.till[k] = Math.max(q.till[k] || 0, now + 90);
          q.pass = k;
        }
      } else {
        q.run = 1;
        q.pass = "";
      }
    }
    ks.forEach((k) => {
      const w = this.want(k, now),
        v = q.lv[k] || 0;
      q.lv[k] = w > v ? Math.min(1, v + 0.5) : Math.max(0, v - 0.34);
    });
  }

  mine(sc) {
    const C = this.cfg,
      P = C.page,
      B = P.badge,
      K = P.kb,
      m = this.model(),
      calm = this.calm(),
      now = performance.now(),
      o = {},
      f1 = (n) => n.toFixed(1),
      A = this.nail(),
      b = this.tag(),
      eye = calm ? 1e9 : (m.sy || 0) + C.H;
    if (calm) {
      b.x = A.x;
      b.y = A.y + B.len;
      b.a = 0;
      b.lx = 0;
      b.yaw = b.side * 180;
    }
    const up = [Math.sin(b.a), -Math.cos(b.a)],
      ex = b.x + up[0] * B.tuck,
      ey = b.y + up[1] * B.tuck,
      d = Math.hypot(ex - A.x, ey - A.y),
      slack = Math.max(0, Math.min(1, (B.len - d) / B.len)),
      L = B.len,
      Y = P.about.y - 60;
    const line = (k) => {
      const x0 = A.x + k * B.gap,
        y0 = A.y,
        x1 = ex + k * B.gap * 0.25,
        y1 = ey,
        mix = (a, z) => a + (z - a) * Math.min(1, slack * 1.5);
      return `M${f1(x0)} ${f1(y0 - Y)}C${f1(mix(x0 + (x1 - x0) / 3 + b.lx, x0 + k * L * 0.42 + b.lx))} ${f1(mix(y0 + (y1 - y0) / 3, y0 + L * 0.72) - Y)} ${f1(mix(x0 + ((x1 - x0) * 2) / 3 + b.lx, x1 + k * L * 0.42 + b.lx))} ${f1(mix(y0 + ((y1 - y0) * 2) / 3, y1 + L * 0.5) - Y)} ${f1(x1)} ${f1(y1 - Y)}`;
    };
    o.sF = line(-1);
    o.sB = line(1);
    o.hang = `translate(${f1(b.x)}px, ${f1(b.y)}px) rotate(${(b.a * 57.2958).toFixed(2)}deg)`;
    o.face = `perspective(${B.w * 4}px) rotateY(${b.yaw.toFixed(1)}deg)`;
    o.gloss = `${(8 + Math.abs((b.yaw - b.side * 180) * 1.7 + b.a * 80)).toFixed(1)}% 0`;
    o.pan = calm
      ? "none"
      : (() => {
          const u = this.seg(eye - P.panel.y, 0, C.H * 0.5),
            v = P.panel.inset * (1 - u) * (1 - u);
          return v < 0.5 ? "none" : `inset(0 ${f1(v)}px round ${P.panel.r}px)`;
        })();
    P.lit.forEach((y, i) => {
      const u = this.seg((eye - y) / C.H, 0.12, 0.4),
        e = u * 112;
      o["li" + i] = u >= 1 ? "none" : `linear-gradient(90deg, #000 ${f1(e - 12)}%, transparent ${f1(e)}%)`;
    });
    // a red light runs down each line; the entry it reaches lights up and stays lit
    P.rails.forEach((R, i) => {
      const u = this.seg((eye - C.H * 0.28 - R.y) / R.h, 0, 1),
        y = u * R.h;
      let at = -1;
      if (u > 0)
        R.dots.forEach((z, j) => {
          if (y >= z - 1) at = j;
        });
      o["rail" + i] = u >= 1 ? "none" : `inset(-30px -30px ${(R.h - y).toFixed(1)}px -30px)`;
      o["ron" + i] = Math.min(1, y / 4).toFixed(2);
      o["tip" + i] = `translate(0px, ${y.toFixed(1)}px)`;
      o["ton" + i] = Math.max(0, Math.min(1, y / 6, (R.h - y) / 8)).toFixed(2);
      R.dots.forEach((z, j) => {
        const s = (j <= at ? " lit" : "") + (j === at && !calm ? " now" : "");
        o[`dt${i}_${j}`] = "dot" + s;
        o[`en${i}_${j}`] = "job" + s;
      });
    });
    const q = this.keyb(),
      H = this.hits(),
      id = q.pass || q.sel,
      cap = typeof id === "number" ? K.caps[id] : null,
      key = K.keys[id];
    o.kb = {};
    Object.keys(K.keys).forEach((k) => {
      const v = calm ? this.want(k, now) : q.lv[k] || 0;
      o.kb[k] = { m: v > 0 && v < 1 ? 1 : 0, d: v >= 1 ? 1 : 0 };
    });
    o.kn = cap ? cap.name : key ? key.name : "Press a key";
    o.ku = cap ? cap.with : key ? key.use : K.hint;
    o.hk = H.k;
    o.hc = {};
    H.c.forEach((c, i) => {
      o.hc["c" + i] = c;
    });
    o.grab = this.grab;
    o.tug = this.tug;
    o.letgo2 = this.loose;
    o.turn = this.turn;
    return o;
  }
}
