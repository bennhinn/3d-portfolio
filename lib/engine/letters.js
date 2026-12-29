// The big words: how each letter is drawn and how it stretches.
import { Component } from "react";

export default class Letters extends Component {
  base(c) {
    return (
      { B: 0.95, E: 0.85, N: 1, Y: 1, H: 1, M: 1.45, A: 1.1, O: 1, U: 0.95, T: 0.95, W: 1.7, R: 1, K: 1.15 }[c] || 0
    );
  }

  least(c, s) {
    return (
      {
        B: 2.1,
        E: 1.8,
        N: 2.4,
        Y: 2.3,
        H: 2.3,
        M: 3.2,
        I: 1,
        ",": 0.95,
        "'": 0.9,
        " ": 0.7,
        A: 2.6,
        O: 2.35,
        U: 2.3,
        T: 2.1,
        W: 3.9,
        R: 2.4,
        K: 2.75,
      }[c] * s
    );
  }

  crown() {
    const m = this.model(),
      C = this.cfg,
      S = C.scale,
      a = (m.roll * Math.PI) / 180,
      px = -22 * S,
      py = -701 * S;
    return {
      x: C.cx - 5 * S + m.lean * C.slide + px * Math.cos(a) - py * Math.sin(a),
      y: C.foot - 245 * S + m.hy + (m.par || 0) + m.rise * C.drop + px * Math.sin(a) + py * Math.cos(a),
    };
  }

  room(at) {
    const C = this.cfg,
      r = C.rows[1],
      k = this.crown(),
      a = 285 * C.scale,
      b = 560 * C.scale;
    return at.map((p) => {
      const d = Math.abs(Math.max(p.x, Math.min(p.x + p.w, k.x)) - k.x) / a;
      return d >= 1 ? 9999 : Math.max(r.h * 0.16, k.y + b * (1 - Math.pow(1 - d * d, 0.55)) - C.air - r.y);
    });
  }

  layout() {
    const m = this.m,
      C = this.cfg;
    return C.rows.map((r, k) => {
      const cs = r.text.split(""),
        need = cs.reduce((n, c) => n + this.least(c, r.s), 0),
        share = m.w[k].reduce((n, w) => n + Math.max(0, w), 0);
      const spare = Math.max(0, (r.span || C.W - 2 * C.pad) - need - r.gap * (cs.length - 1));
      let x = C.pad;
      return cs.map((c, i) => {
        const w = this.least(c, r.s) + (spare * Math.max(0, m.w[k][i])) / share,
          p = { x, w };
        x += w + r.gap;
        return p;
      });
    });
  }

  soft(p, r) {
    const q = (n) => Math.round(n * 10) / 10,
      n = p.length;
    let d = "";
    for (let i = 0; i < n; i++) {
      const a = p[(i + n - 1) % n],
        b = p[i],
        c = p[(i + 1) % n],
        la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1,
        lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1,
        k = Math.min(r, la * 0.48, lc * 0.48);
      d += `${i ? "L" : "M"}${q(b[0] + ((a[0] - b[0]) / la) * k)} ${q(b[1] + ((a[1] - b[1]) / la) * k)}Q${q(b[0])} ${q(b[1])} ${q(b[0] + ((c[0] - b[0]) / lc) * k)} ${q(b[1] + ((c[1] - b[1]) / lc) * k)}`;
    }
    return d + "z";
  }

  glyph(c, w, h, s) {
    const R = this.cfg.round,
      t = Math.min(s * 0.86, h * 0.2),
      q = (n) => Math.round(n * 10) / 10;
    const run = (dx, dy, th) => {
      let k = th;
      for (let i = 0; i < 6; i++) k = (th * Math.hypot(Math.max(0, dx - k), dy)) / dy;
      return Math.min(k, dx * 0.6);
    };
    if (c === "I")
      return this.soft(
        [
          [0, 0],
          [w, 0],
          [w, h],
          [0, h],
        ],
        R,
      );
    if (c === "H") {
      const a = h * 0.47 - t / 2,
        b = a + t;
      return this.soft(
        [
          [0, 0],
          [s, 0],
          [s, a],
          [w - s, a],
          [w - s, 0],
          [w, 0],
          [w, h],
          [w - s, h],
          [w - s, b],
          [s, b],
          [s, h],
          [0, h],
        ],
        R,
      );
    }
    if (c === "E") {
      const a = h * 0.48 - t / 2,
        b = a + t;
      return this.soft(
        [
          [0, 0],
          [w, 0],
          [w, t],
          [s, t],
          [s, a],
          [w * 0.9, a],
          [w * 0.9, b],
          [s, b],
          [s, h - t],
          [w, h - t],
          [w, h],
          [0, h],
        ],
        R,
      );
    }
    if (c === "N") {
      const k = run(w, h, s * 0.98);
      return this.soft(
        [
          [0, 0],
          [k, 0],
          [w - s, (h * (w - s - k)) / (w - k)],
          [w - s, 0],
          [w, 0],
          [w, h],
          [w - k, h],
          [s, (h * s) / (w - k)],
          [s, h],
          [0, h],
        ],
        R,
      );
    }
    if (c === "M") {
      const d = h * 0.86,
        k = run(w / 2, d, s * 0.92),
        a = w / 2 - k / 2,
        b = w / 2 + k / 2,
        y = (d * s) / a;
      return this.soft(
        [
          [0, 0],
          [k, 0],
          [w / 2, (d * (w / 2 - k)) / a],
          [w - k, 0],
          [w, 0],
          [w, h],
          [w - s, h],
          [w - s, y],
          [b, d],
          [a, d],
          [s, y],
          [s, h],
          [0, h],
        ],
        R,
      );
    }
    if (c === "Y") {
      const d = h * 0.52,
        k = Math.max(s, run(w / 2, d, s * 0.94)),
        a = w / 2 - k / 2,
        y = Math.min(h * 0.9, (d * (w - s)) / 2 / a);
      return this.soft(
        [
          [0, 0],
          [k, 0],
          [w / 2, (d * (w / 2 - k)) / a],
          [w - k, 0],
          [w, 0],
          [(w + s) / 2, y],
          [(w + s) / 2, h],
          [(w - s) / 2, h],
          [(w - s) / 2, y],
        ],
        R,
      );
    }
    if (c === "'")
      return this.soft(
        [
          [0, 0],
          [w, 0],
          [w * 0.78, s * 1.5],
          [w * 0.22, s * 1.5],
        ],
        R * 0.6,
      );
    if (c === ",")
      return this.soft(
        [
          [0, h - s],
          [w, h - s],
          [w, h - s * 0.3],
          [w * 0.58, h + s * 0.16],
          [w * 0.1, h + s * 0.16],
          [w * 0.36, h - s * 0.12],
          [0, h - s * 0.12],
        ],
        R * 0.6,
      );
    if (c === " ") return "M0 0z";
    const bend = (dx, dy, th) => {
      let k = th;
      for (let i = 0; i < 6; i++) k = (th * Math.hypot(Math.max(0, dx - k), dy)) / dy;
      return Math.min(k, dx * 0.7);
    };
    const arc = (x, y, r, a, b) =>
      Array.from({ length: 13 }, (_, i) => {
        const u = ((a + ((b - a) * i) / 12) * Math.PI) / 180;
        return [x + r * Math.cos(u), y + r * Math.sin(u)];
      });
    if (c === "T")
      return this.soft(
        [
          [0, 0],
          [w, 0],
          [w, t],
          [(w + s) / 2, t],
          [(w + s) / 2, h],
          [(w - s) / 2, h],
          [(w - s) / 2, t],
          [0, t],
        ],
        R,
      );
    if (c === "O" || c === "U") {
      const o = Math.min(w / 2, h * 0.44),
        n = Math.max(1.5, Math.min(o - s * 0.8, (w - 2 * s) / 2 - 0.5, (h - 2 * t) / 2 - 0.5)),
        B = h - t,
        W = w - s;
      if (c === "U")
        return this.soft(
          [
            [0, 0],
            [s, 0],
            ...arc(s + n, B - n, n, 180, 90),
            ...arc(W - n, B - n, n, 90, 0),
            [W, 0],
            [w, 0],
            ...arc(w - o, h - o, o, 0, 90),
            ...arc(o, h - o, o, 90, 180),
          ],
          R,
        );
      return (
        this.soft(
          [
            ...arc(o, o, o, 180, 270),
            ...arc(w - o, o, o, 270, 360),
            ...arc(w - o, h - o, o, 0, 90),
            ...arc(o, h - o, o, 90, 180),
          ],
          R,
        ) +
        this.soft(
          [
            ...arc(s + n, t + n, n, 270, 180),
            ...arc(s + n, B - n, n, 180, 90),
            ...arc(W - n, B - n, n, 90, 0),
            ...arc(W - n, t + n, n, 360, 270),
          ],
          R,
        )
      );
    }
    if (c === "A") {
      const f = s * 1.12,
        a = w / 2 - f / 2,
        k = bend(a, h, s * 0.96),
        L = (y) => a * (1 - y / h) + k,
        y1 = h * 0.6,
        y2 = y1 + t * 0.92,
        y0 = h * (1 - (w / 2 - k) / a);
      return (
        this.soft(
          [
            [0, h],
            [a, 0],
            [a + f, 0],
            [w, h],
            [w - k, h],
            [w - L(y2), y2],
            [L(y2), y2],
            [k, h],
          ],
          R,
        ) +
        this.soft(
          [
            [w / 2, Math.max(t, y0)],
            [L(y1), y1],
            [w - L(y1), y1],
          ],
          R * 0.45,
        )
      );
    }
    if (c === "W") {
      const k = bend(w * 0.2, h, s * 1.06),
        a = w * 0.145,
        f = s * 0.96,
        m = 0,
        C0 = w / 2,
        X = (p, q, u, v) => {
          const d = (p[0] - q[0]) * (u[1] - v[1]) - (p[1] - q[1]) * (u[0] - v[0]),
            g = p[0] * q[1] - p[1] * q[0],
            e = u[0] * v[1] - u[1] * v[0];
          return [(g * (u[0] - v[0]) - (p[0] - q[0]) * e) / d, (g * (u[1] - v[1]) - (p[1] - q[1]) * e) / d];
        };
      const i1 = X([k, 0], [a + k, h], [a, h], [C0 - f / 2, m]),
        i2 = X([a + k, h], [C0 + f / 2, m], [C0, 0], [C0, h]),
        F = (p) => [w - p[0], p[1]];
      return this.soft(
        [
          [0, 0],
          [k, 0],
          i1,
          [C0 - f / 2, m],
          [C0 + f / 2, m],
          F(i1),
          [w - k, 0],
          [w, 0],
          [w - a, h],
          [w - a - k, h],
          i2,
          [a + k, h],
          [a, h],
        ],
        R * 0.8,
      );
    }
    if (c === "K") {
      const k = bend(w - s, h * 0.55, s * 0.9),
        y1 = h * 0.44,
        g = y1 / (w - k - s),
        Z = (u) => [w - u * (w - s), g * u * (w - s)];
      return this.soft(
        [
          [0, 0],
          [s, 0],
          [s, y1],
          [w - k, 0],
          [w, 0],
          Z(0.45),
          [w, h],
          [w - k, h],
          Z(0.74),
          [s, Math.min(h * 0.86, g * (w - s))],
          [s, h],
          [0, h],
        ],
        R * 0.8,
      );
    }
    if (c === "R") {
      const U = w * 0.96,
        b = h * 0.6,
        o = Math.min(U * 0.5, b / 2),
        n = Math.max(3, Math.min(o - s * 0.8, b / 2 - t)),
        k = bend(w * 0.4, h - b, s * 1.02),
        x = Math.max(s + k * 0.7, w * 0.62),
        W = U - s;
      return (
        this.soft(
          [
            [0, 0],
            ...arc(U - o, o, o, 270, 360),
            ...arc(U - o, b - o, o, 0, 70),
            [w, h],
            [w - k, h],
            [x - k * 0.5, b],
            [s, b],
            [s, h],
            [0, h],
          ],
          R * 0.8,
        ) +
        this.soft([[s, t], [s, b - t], ...arc(W - n, b - t - n, n, 90, 0), ...arc(W - n, t + n, n, 360, 270)], R * 0.5)
      );
    }
    const cut = h * 0.48,
      U = w * 0.95,
      b1 = cut + t / 2,
      a2 = cut - t / 2,
      r1 = Math.min(U * 0.5, b1 / 2),
      r2 = Math.min(w * 0.5, (h - a2) / 2);
    const x1 = U - r1,
      y1 = b1 - r1,
      x2 = w - r2,
      y2 = a2 + r2,
      dx = x2 - x1,
      dy = y2 - y1,
      D = Math.hypot(dx, dy),
      f = (D * D + r1 * r1 - r2 * r2) / (2 * D),
      g = Math.sqrt(Math.max(0, r1 * r1 - f * f));
    const px = x1 + (dx * f) / D + (dy * g) / D,
      py = y1 + (dy * f) / D - (dx * g) / D,
      k = Math.min(R, h * 0.2);
    const hole = (a, b, W) => {
      const ro = Math.min(W * 0.5, (b - a) / 2),
        v = Math.max(3, Math.min(Math.max(3, ro - s * 0.86), (b - a) / 2 - t)),
        l = Math.min(R * 0.7, v),
        T = a + t,
        B = b - t,
        x = W - s;
      return `M${q(s)} ${q(T + l)}V${q(B - l)}Q${q(s)} ${q(B)} ${q(s + l)} ${q(B)}H${q(x - v)}A${q(v)} ${q(v)} 0 0 0 ${q(x)} ${q(B - v)}V${q(T + v)}A${q(v)} ${q(v)} 0 0 0 ${q(x - v)} ${q(T)}H${q(s + l)}Q${q(s)} ${q(T)} ${q(s)} ${q(T + l)}z`;
    };
    return (
      `M${q(k)} 0H${q(x1)}A${q(r1)} ${q(r1)} 0 0 1 ${q(U)} ${q(r1)}V${q(y1)}A${q(r1)} ${q(r1)} 0 0 1 ${q(px)} ${q(py)}A${q(r2)} ${q(r2)} 0 0 1 ${q(w)} ${q(y2)}V${q(h - r2)}A${q(r2)} ${q(r2)} 0 0 1 ${q(x2)} ${q(h)}H${q(k)}Q0 ${q(h)} 0 ${q(h - k)}V${q(k)}Q0 0 ${q(k)} 0z` +
      hole(0, b1, U) +
      hole(a2, h, w)
    );
  }

  word(W, wt) {
    const cs = W.text.split(""),
      need = cs.reduce((n, c) => n + this.least(c, W.s), 0),
      share = wt.reduce((n, w) => n + Math.max(0, w), 0),
      spare = Math.max(0, W.span - need - W.gap * (cs.length - 1));
    let x = W.x;
    return cs.map((c, i) => {
      const w = this.least(c, W.s) + (spare * Math.max(0, wt[i])) / share,
        p = { x, w };
      x += w + W.gap;
      return p;
    });
  }

  spell(W, wt, run, line) {
    const m = this.model(),
      at = this.word(W, wt),
      ease = (v) => v * v * (3 - 2 * v);
    return W.text.split("").map((c, i) => {
      const p = at[i],
        d = this.glyph(c, p.w, W.h, W.s),
        u = (p.x + p.w / 2 - W.x) / W.span,
        f = ease(Math.max(0, Math.min(1, (run * 1.35 - u) / 0.35)));
      return {
        d,
        left: p.x.toFixed(1) + "px",
        w: p.w.toFixed(1) + "px",
        clip: `path("${d}")`,
        on: f.toFixed(3),
        line: (line * (1 - f * 0.9)).toFixed(3),
        sheen: `${(m.lean * 26 - (p.x - W.x) * 0.6).toFixed(1)}px 0`,
      };
    });
  }
}
