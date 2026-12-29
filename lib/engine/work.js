// Work: flying into the room, the desktop, its dock and its windows.
import Apps from "./apps";
import { load } from "../load";

export default class Work extends Apps {
  mac() {
    return (
      this.mc ||
      (this.mc = {
        open: -1,
        phase: "home",
        t0: 0,
        t1: 0,
        ms: 1,
        next: -1,
        up: false,
        dy: 0,
        k: [],
        pos: [],
        mx: -1,
        my: -1,
        T: -1,
        on: false,
        used: false,
        rub: 0,
      })
    );
  }

  nodes() {
    if (this.rf && this.rf.room.isConnected) return this.rf;
    const r = this.el && this.el.querySelector(".den");
    if (!r) return null;
    const g = (c) => r.querySelector(c);
    g(".m-wins").addEventListener(
      "wheel",
      (e) => {
        const s = e.target.closest(".scrolls");
        if (!s || s.scrollHeight <= s.clientHeight + 1) e.preventDefault();
      },
      { passive: false },
    );
    /* a page inside a window can ask to be scrolled into view: the site behind it stays where it is */
    const E = this.el;
    if (E && !E.__held) {
      E.__held = true;
      E.addEventListener("scroll", () => {
        const M = this.mac();
        if (M.open >= 0 && M.lock !== undefined && !this.trip && this.el === E && Math.abs(E.scrollTop - M.lock) > 1)
          E.scrollTop = M.lock;
      });
    }
    return (this.rf = {
      room: r,
      cv: g(".fly"),
      still: g(".m-still"),
      mac: g(".mac"),
      hint: g(".m-hint"),
      genie: g(".m-genie"),
      dock: g(".m-dock"),
      bed: g(".m-bed"),
      sep: g(".m-sep"),
      tip: g(".m-tip"),
      wins: g(".m-wins"),
      note: g(".m-note"),
      apps: Array.from(r.querySelectorAll(".m-app")).sort(
        (a, b) => a.getAttribute("data-i") - b.getAttribute("data-i"),
      ),
    });
  }

  /* past the last frame: how much wider and taller the screen is by now */
  near4(T) {
    const S = this.cfg.page.stage,
      { mw, H, z: big } = this.props.fit,
      s = big.work,
      z = Math.min(1, (T - S.n + 1) / S.zoom);
    return [Math.pow(mw / S.dw / (S.part * s), z), Math.pow(H / S.dh / (S.part * s), z)];
  }

  /* where the screen is in the film: between two frames, and past the last one until it fills the window */
  quad(T) {
    const S = this.cfg.page.stage,
      n = S.n - 1;
    if (T >= n) {
      const [a, b] = this.near4(T);
      return S.q[n].map((p) => [0.5 + (p[0] - 0.5) * a, 0.5 + (p[1] - 0.5) * b]);
    }
    const k = Math.floor(T),
      f = T - k;
    return S.q[k].map((p, i) => [p[0] + (S.q[k + 1][i][0] - p[0]) * f, p[1] + (S.q[k + 1][i][1] - p[1]) * f]);
  }

  box(q) {
    let a = 0;
    for (let i = 0; i < 4; i++) {
      const p = q[i],
        r = q[(i + 1) % 4];
      a += p[0] * r[1] - r[0] * p[1];
    }
    return [
      (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4,
      (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4,
      Math.sqrt(Math.abs(a / 2)),
    ];
  }

  pin(w, h, q) {
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q,
      a1 = x1 - x2,
      a2 = x3 - x2,
      a3 = x0 - x1 + x2 - x3,
      b1 = y1 - y2,
      b2 = y3 - y2,
      b3 = y0 - y1 + y2 - y3,
      D = a1 * b2 - a2 * b1,
      g = (a3 * b2 - a2 * b3) / D,
      k = (a1 * b3 - a3 * b1) / D;
    return (
      "matrix3d(" +
      [
        (x1 - x0 + g * x1) / w,
        (y1 - y0 + g * y1) / w,
        0,
        g / w,
        (x3 - x0 + k * x3) / h,
        (y3 - y0 + k * y3) / h,
        0,
        k / h,
        0,
        0,
        1,
        0,
        x0,
        y0,
        0,
        1,
      ]
        .map((v) => v.toFixed(9))
        .join(",") +
      ")"
    );
  }

  /* the film: one sheet of small frames first, then the full ones, a few of them unpacked at a time */
  async reel() {
    if (this.fm) return;
    const S = this.cfg.page.stage,
      F = (this.fm = { raw: [], bmp: new Map(), wait: new Set(), low: null, dirty: true, T: -1, k: 0 });
    const im = new Image();
    im.onload = () => {
      F.low = im;
      F.dirty = true;
    };
    im.src = S.low;
    for (const u of S.packs) {
      try {
        const j = await load(u);
        Object.keys(j).forEach((k) => {
          F.raw[+k] = j[k];
        });
        F.dirty = true;
      } catch (e) {}
    }
  }


  thaw(k, dir) {
    const F = this.fm,
      n = this.cfg.page.stage.n,
      want = [k];
    for (let i = 1; i < 8; i++) {
      want.push(k + dir * i);
      if (i < 4) want.push(k - dir * i);
    }
    F.k = k;
    want
      .filter((i) => i >= 0 && i < n && F.raw[i] && !F.bmp.has(i) && !F.wait.has(i))
      .slice(0, Math.max(0, 5 - F.wait.size))
      .forEach((i) => {
        F.wait.add(i);
        createImageBitmap(F.raw[i])
          .then((b) => {
            F.wait.delete(i);
            F.bmp.set(i, b);
            if (Math.abs(i - F.k) < 2) F.dirty = true;
            if (F.bmp.size > 13) {
              const far = Array.from(F.bmp.keys()).sort((p, q) => Math.abs(q - F.k) - Math.abs(p - F.k))[0];
              F.bmp.get(far).close();
              F.bmp.delete(far);
            }
          })
          .catch(() => F.wait.delete(i));
      });
  }

  film(T, R) {
    const F = this.fm,
      S = this.cfg.page.stage;
    if (!F) return;
    const n = S.n - 1,
      k = Math.min(n, Math.floor(T)),
      j = Math.min(n, k + 1),
      f = Math.min(T, n) - k;
    this.thaw(f > 0.5 ? j : k, T >= F.T ? 1 : -1);
    if (F.T === T && !F.dirty) return;
    F.T = T;
    F.dirty = false;
    if (!F.low && !F.bmp.size) return;
    const X = R.cv.getContext("2d"),
      W = R.cv.width,
      H = R.cv.height,
      now = this.box(this.quad(T)),
      past = T > n ? Math.max(1, Math.min(...this.near4(T))) : 0,
      [lw, lh, cols] = S.cell;
    const lay = (i, a) => {
      const b = F.bmp.get(i),
        c = this.box(S.q[i]),
        r = past || now[2] / c[2],
        x = (now[0] - c[0] * r) * W,
        y = (now[1] - c[1] * r) * H;
      X.globalAlpha = a;
      if (b) X.drawImage(b, x, y, W * r, H * r);
      else if (F.low) X.drawImage(F.low, (i % cols) * lw, Math.floor(i / cols) * lh, lw, lh, x, y, W * r, H * r);
    };
    const a = F.bmp.has(k),
      b = F.bmp.has(j);
    if (!a && !F.low && !b) return;
    X.clearRect(0, 0, W, H);
    if (a || F.low) lay(k, 1);
    if (f > 0.004 && (b || !a)) lay(j, a || !b ? f : 1);
    X.globalAlpha = 1;
    if (F.bmp.has(k) && !F.on) {
      F.on = true;
      R.still.style.visibility = "hidden";
    }
  }

  /* one step of the room: how far in are we, where is the desktop, what is the dock doing */
  depth(sc) {
    const S = this.cfg.page.stage,
      m = this.model(),
      end = S.n - 1 + S.zoom,
      p = this.seg(this.calm() ? sc : m.sy === undefined ? sc : m.sy, S.y + S.rest, S.y + S.rest + S.fly);
    return this.calm() ? (p < 0.45 ? 0 : end) : (0.6 * p + 0.4 * p * p * (3 - 2 * p)) * end;
  }

  workFlow(sc) {
    const R = this.nodes(),
      S = this.cfg.page.stage,
      M = this.mac(),
      m = this.model(),
      w = this.w(),
      t = performance.now();
    if (!R) return;
    const end = S.n - 1 + S.zoom,
      calm = this.calm();
    let T = this.depth(sc);
    const still = Math.abs(T - (M.raw === undefined ? T : M.raw)) < 0.012;
    M.raw = T;
    M.rest = still ? Math.min(1, (M.rest || 0) + 0.05) : Math.max(0, (M.rest || 0) - 0.2);
    if (T < S.n - 1 && !calm) {
      const e = M.rest * M.rest * (3 - 2 * M.rest);
      T += (Math.round(T) - T) * e;
    }
    T = Math.max(0, Math.min(end, T));
    if (T > end - 0.02) T = end;
    const u = T / (S.n - 1),
      inside = T === end;
    this.film(T, R);
    if (T !== M.T) {
      const q = this.quad(T),
        o = calm ? (inside ? 1 : 0) : this.seg(u, S.fade[0], S.fade[1]),
        s = R.mac.style,
        z = Math.max(0, (T - S.n + 1) / S.zoom),
        grow = this.box(q)[2] / this.box(S.q[0])[2];
      s.visibility = o > 0 ? "visible" : "hidden";
      s.opacity = o.toFixed(3);
      const V = this.props.fit,
        s4 = V.z.work;
      s.transform = inside
        ? V.mw === V.W
          ? "none"
          : `translate(${((V.W - V.mw) / 2).toFixed(2)}px, 0)`
        : this.pin(
            V.mw,
            V.H,
            q.map((p) => [V.W / 2 + (p[0] - 0.5) * this.cfg.W * s4, V.H / 2 + (p[1] - 0.5) * this.cfg.H * s4]),
          );
      s.borderRadius = inside ? "0" : (S.round * (1 - z)).toFixed(1) + "px";
      s.willChange = inside ? "auto" : "transform";
      this.el.querySelectorAll(".wordz").forEach((e) => {
        e.style.transform = `scale(${Math.pow(grow, 0.5).toFixed(4)})`;
        e.style.opacity = (1 - this.seg(u, S.word[0], S.word[1])).toFixed(3);
      });
      this.el.querySelectorAll(".m-hint").forEach((e) => {
        e.style.opacity = (1 - this.seg(T, 0.4, 3)).toFixed(3);
      });
      M.T = T;
    }
    if (inside !== M.on) {
      M.on = inside;
      R.mac.inert = !inside;
      R.room.classList.toggle("in", inside);
      if (inside) {
        M.since = t;
        this.stock();
        if (M.focus) {
          M.focus = false;
          this.later(() => {
            const b = R.apps[0];
            if (b) b.focus({ preventScroll: true });
          }, 60);
        }
      } else if (M.open >= 0) this.bail();
    }
    m.mac = u > S.fade[0] + 0.06;
    R.note.classList.toggle("on", inside && !M.used && t - M.since > 700);
    if (inside && !M.used && !M.nod && !calm && t - M.since > 1500) {
      M.nod = true;
      M.hop = { i: 0, t0: t, n: 2 };
    }
    if (u > S.fade[0]) {
      this.dock(t, R);
      this.genie(t, R);
    }
    if (m.near && !m.mac) {
      const c = this.el.querySelector(".flyL"),
        F = this.fm;
      if (c) {
        const X = c.getContext("2d");
        X.clearRect(0, 0, c.width, c.height);
        if (F && F.on) X.drawImage(R.cv, 0, 0, c.width, c.height);
        else if (R.still.complete && R.still.naturalWidth) X.drawImage(R.still, 0, 0, c.width, c.height);
      }
    }
    if (this.front(0) && !w.met && !w.touched && t - M.t1 > 500) {
      w.met = true;
      this.put({ tidy: true });
    }
    if (w.play && !this.front(0)) this.quiet();
    if (this.front(2) && !w.tv && t - M.t1 > 120) this.put({ tv: true });
    if (w.st !== "idle" && !this.front(2)) this.tune("idle");
    if (w.seat && this.front(1) && t > (w.next || 0)) {
      if (w.next) this.other();
      w.next = t + 3600 + 1800 * Math.random();
    }
  }

  front(i) {
    const M = this.mac();
    return M.open === i && M.phase === "open";
  }

  come(i) {
    const M = this.mac(),
      P = this.cfg.page;
    if (P.pose && M.pose) return M.pose.come;
    return this.front(i) ? this.seg(performance.now(), M.t1 + 60, M.t1 + 1260) : 0;
  }

  goIn = () => {
    const S = this.cfg.page.stage,
      M = this.mac(),
      to = S.y + S.rest + S.fly + S.hold * 0.6,
      from = this.top();
    if (!this.el) return;
    M.focus = !!(
      document.activeElement &&
      document.activeElement.matches &&
      document.activeElement.matches(".m-enter:focus-visible")
    );
    if (this.calm()) {
      M.lock = undefined;
      this.el.scrollTop = to + this.props.fit.up;
      return;
    }
    this.trip = { from, to, t0: performance.now(), ms: 1200 + Math.max(0, to - from) * 0.8 };
  };

  /* the dock swells under the pointer, hops when pressed and ducks out of the way of an open project */
  dock(t, R) {
    const M = this.mac(),
      D = this.cfg.page.mac,
      C = this.cfg,
      calm = this.calm(),
      busy = M.phase === "open" || (M.phase === "opening" && M.pic && t - M.t0 > M.ms * 0.75);
    if (busy && !D.touch) {
      if (M.my > C.H - 5 || M.foc >= 0) M.up = true;
      else if (M.my < C.H - 150) M.up = false;
    } else M.up = false;
    const want = busy && !M.up ? D.hide : 0;
    M.dy = calm ? want : Math.abs(want - M.dy) < 0.3 ? want : M.dy + (want - M.dy) * 0.2;
    const near = M.on && !D.touch && !calm && M.mx >= 0 && want === 0 && M.my > C.H - D.up - D.size * 1.5;
    let sum = 0,
      hov = -1;
    const n = D.xs.length;
    for (let i = 0; i < n; i++) {
      const d = Math.min(1, Math.abs(M.mx - D.xs[i]) / D.reach),
        k = near ? 1 + D.grow * Math.pow(Math.cos((d * Math.PI) / 2), 2) : 1,
        a = M.k[i] || 1;
      M.k[i] = Math.abs(k - a) < 0.002 ? k : a + (k - a) * 0.26;
      sum += D.size * M.k[i] + D.gap;
    }
    const wide = sum + D.slot,
      foot = C.H - D.up;
    let x = C.W / 2 - wide / 2,
      sig = M.dy.toFixed(1);
    const at = D.xs.map((_, i) => {
      if (i === D.cut) {
        M.sx = x + D.slot / 2;
        x += D.slot;
      }
      const w = D.size * M.k[i],
        p = { x: x + D.gap / 2, w, y: 0 };
      x += w + D.gap;
      if (M.hop && M.hop.i === i) {
        const v = (t - M.hop.t0) / 330;
        if (v < M.hop.n) p.y = -D.size * 0.42 * Math.abs(Math.sin(v * Math.PI)) * (1 - 0.3 * Math.floor(v));
        else M.hop = null;
      }
      if (near && M.mx > p.x - D.gap / 2 && M.mx <= p.x + w + D.gap / 2) hov = i;
      sig += "|" + p.x.toFixed(1) + "," + w.toFixed(1) + "," + p.y.toFixed(1);
      return p;
    });
    at.forEach((p, i) => {
      M.pos[i] = { x: p.x + p.w / 2, y: foot - p.w / 2, w: p.w };
    });
    D.desk.forEach((q, i) => {
      M.pos[n + i] = q;
    });
    if (M.foc >= 0 && hov < 0 && M.foc < n) hov = M.foc;
    if (busy && want) hov = -1;
    if (sig !== M.sig) {
      M.sig = sig;
      R.dock.style.transform = `translateY(${M.dy.toFixed(1)}px)`;
      if (n) {
        at.forEach((p, i) => {
          R.apps[i].style.transform =
            `translate(${p.x.toFixed(2)}px, ${(foot - D.size + p.y).toFixed(2)}px) scale(${M.k[i].toFixed(4)})`;
        });
        R.bed.style.width = (wide + D.pad * 2).toFixed(1) + "px";
        if (R.sep) R.sep.style.transform = `translateX(${(M.sx || 0).toFixed(1)}px)`;
      }
    }
    if (R.tip) {
      if (hov >= 0) {
        if (M.hov !== hov) R.tip.textContent = D.names[hov];
        R.tip.style.transform = `translate(${(at[hov].x + at[hov].w / 2).toFixed(1)}px, ${(foot - at[hov].w - 17 + at[hov].y).toFixed(1)}px) translate(-50%, -100%)`;
      }
      if (M.hov !== hov) R.tip.style.opacity = hov >= 0 ? 1 : 0;
      M.hov = hov;
    }
  }

  over2 = (e) => {
    const M = this.mac();
    if (e.pointerType === "touch") {
      M.mx = -1;
      return;
    }
    [M.mx, M.my] = this.at(e);
  };

  away2 = () => {
    const M = this.mac();
    M.mx = -1;
    M.my = -1;
  };

  /* a window pours out of its icon, and back into it */
  face(i, first) {
    const w = this.w(),
      late = this.late(),
      j = first ? 0 : w.tab;
    if (i > 5) return ["g", "k", "l", "c", "h"][i - 6] + j;
    if (j) return { 1: ["", "s3"], 3: ["", "u3", "u4"], 5: ["", "r1"] }[i][j];
    return [
      first ? "m0" : w.dark ? "m2" : w.tidy ? "m1" : "m0",
      first ? "s0" : w.seat ? "s2" : "s1",
      (first ? ["t0", "t1"] : ["t2", "t3"])[late ? 1 : 0],
      first ? "u0" : w.um > 2 ? "u2" : "u1",
      "x0",
      "r0",
    ][i];
  }

  async stock() {
    if (this.st) return;
    this.st = {};
    const P = this.cfg.page;
    P.mac.warm.forEach((u) => {
      const i = new Image();
      i.src = u;
    });
    if (P.pose) return;
    for (const u of P.mac.stills) {
      try {
        const j = await load(u);
        Object.keys(j).forEach((k) => {
          this.st[k] = j[k];
        });
      } catch (e) {}
    }
  }

  async pic2(k) {
    const b = this.st && this.st[k];
    try {
      return b ? await createImageBitmap(b) : null;
    } catch (e) {
      return null;
    }
  }

  app = (i) => (e) => {
    const M = this.mac();
    if (!M.on || M.phase === "opening" || M.phase === "closing") return;
    M.key = e.detail === 0;
    if (M.phase === "open") {
      if (M.open === i) return;
      M.next = i;
      this.shut();
    } else this.pour(i);
  };

  async pour(i) {
    const M = this.mac(),
      t = performance.now();
    M.open = i;
    M.phase = "opening";
    M.used = true;
    M.pic = null;
    M.hop = { i, t0: t, n: 1 };
    M.rub = 0;
    M.ready = false;
    M.held = 0;
    M.lock = this.el.scrollTop;
    this.el.style.overflowY = "hidden";
    this.put({});
    if (i === 4) this.boot();
    this.fill();
    const b = this.calm() ? null : await this.pic2(this.face(i, true));
    if (M.open !== i || M.phase !== "opening") return;
    if (!b) {
      this.landed();
      return;
    }
    M.pic = b;
    M.t0 = performance.now();
    M.ms = 640;
  }

  landed() {
    const M = this.mac(),
      R = this.nodes();
    M.phase = "open";
    M.t1 = performance.now();
    M.pic = null;
    R.wins.style.visibility = "visible";
    this.put({});
    if (this.calm()) this.settle();
    if (M.key)
      this.later(() => {
        const b = R.wins.querySelector(".m-close");
        if (b) b.focus({ preventScroll: true });
      }, 40);
  }

  settle() {
    const M = this.mac();
    if (M.open === 0) this.put({ tidy: true });
    if (M.open === 2) this.put({ tv: true });
  }

  shut = async (e) => {
    const M = this.mac(),
      R = this.nodes();
    if (M.phase !== "open") return;
    if (e && e.detail === 0) M.key = true;
    const i = M.open;
    M.phase = "closing";
    M.pic = null;
    M.held = 0;
    if (this.w().play) this.quiet();
    if (this.w().st !== "idle") this.tune("idle");
    const b = this.calm() ? null : await this.pic2(this.face(i, false));
    if (M.phase !== "closing") return;
    if (!b) {
      this.home();
      return;
    }
    M.pic = b;
    M.t0 = performance.now();
    M.ms = 520;
  };

  home() {
    const M = this.mac(),
      R = this.nodes(),
      i = M.open,
      next = M.next;
    R.wins.style.visibility = "hidden";
    M.open = -1;
    M.phase = "home";
    M.pic = null;
    M.next = -1;
    M.lock = undefined;
    this.el.style.overflowY = "auto";
    clearTimeout(this.sos);
    this.put({
      tidy: false,
      touched: false,
      met: false,
      dark: false,
      mute: {},
      seat: 0,
      said: "",
      fresh: 0,
      next: 0,
      gone: this.cfg.page.bus.taken.slice(),
      tv: false,
      night: null,
      focus: 0,
      cur: -1,
      um: 1,
      hold: false,
      tab: 0,
      pg: "",
      lostR: false,
    });
    if (next >= 0) {
      this.pour(next);
      return;
    }
    if (M.key && i >= 0)
      this.later(() => {
        const b = R.apps[i];
        if (b) b.focus({ preventScroll: true });
      }, 40);
  }

  bail() {
    const M = this.mac(),
      R = this.nodes();
    M.held = 0;
    if (this.w().play) this.quiet();
    if (this.w().st !== "idle") this.tune("idle");
    R.genie.getContext("2d").clearRect(0, 0, R.genie.width, R.genie.height);
    M.key = false;
    M.next = -1;
    this.home();
  }

  /* the picture stays on top until the app under it has drawn itself */
  free() {
    const M = this.mac(),
      R = this.nodes();
    M.held = 0;
    if (M.pic || !R.genie) return;
    R.genie.style.opacity = 0;
    M.wipe = performance.now() + 260;
  }

  genie(t, R) {
    const M = this.mac(),
      G = this.cfg.page.mac.win,
      C = this.cfg;
    if (!M.pic) {
      if (M.held && t > M.held) this.free();
      if (M.wipe && t > M.wipe) {
        M.wipe = 0;
        R.genie.getContext("2d").clearRect(0, 0, R.genie.width, R.genie.height);
      }
      return;
    }
    const opening = M.phase === "opening",
      u = this.seg(t, M.t0, M.t0 + M.ms),
      v = opening ? 1 - u : u,
      ss = (a) => a * a * (3 - 2 * a),
      I = M.pos[M.open],
      X = R.genie.getContext("2d"),
      k = R.genie.width / C.W,
      mix = (a, b, f) => a + (b - a) * f;
    R.genie.style.opacity = 1;
    M.wipe = 0;
    if (!opening) R.wins.style.visibility = "hidden";
    const pull = ss(this.seg(v, 0, 0.46)),
      drop = ss(this.seg(v, 0.22, 1)),
      low = ss(this.seg(v, 0, 0.5)),
      iy = I.y + I.w * 0.1,
      top = mix(G.y, iy, drop),
      bot = mix(G.y + G.h, iy + 2, low),
      b = M.pic,
      step = 2 / k,
      side = I.y < C.H * 0.6;
    X.setTransform(k, 0, 0, k, 0, 0);
    X.clearRect(0, 0, C.W, C.H);
    X.globalAlpha = 1;
    if (side) {
      const f = ss(v),
        x = mix(G.x, I.x - I.w / 2, f),
        y = mix(G.y, I.y - I.w / 2, f),
        w = mix(G.w, I.w, f),
        h = mix(G.h, I.w, f);
      X.globalAlpha = 1 - Math.pow(v, 6);
      X.drawImage(b, x, y, w, h);
    } else
      for (let y = top; y < bot; y += step) {
        const s = ss(this.seg(y, G.y, iy)) * pull,
          x0 = mix(G.x, I.x - I.w * 0.42, s),
          x1 = mix(G.x + G.w, I.x + I.w * 0.42, s),
          sy = ((y - top) / (bot - top)) * b.height,
          sh = Math.min(b.height - sy, Math.max(1, (step / (bot - top)) * b.height));
        if (sh > 0) X.drawImage(b, 0, sy, b.width, sh, x0, y, x1 - x0, step + 0.6);
      }
    X.globalAlpha = 1;
    if (u < 1) return;
    b.close && b.close();
    M.pic = null;
    if (opening) {
      const L = this.cfg.page.mac.frames[M.open];
      this.landed();
      M.held = L && L[0] && !M.ready ? t + 2500 : 0;
      if (!M.held) this.free();
    } else {
      X.clearRect(0, 0, C.W, C.H);
      this.home();
    }
  }

  rub = (e) => {
    const M = this.mac(),
      t = performance.now();
    if (M.phase !== "open" || (e.target.closest && e.target.closest(".scrolls"))) return;
    const F = [...this.nodes().wins.querySelectorAll(".m-frame")].find(
      (f) => f.srcdoc && getComputedStyle(f).visibility === "visible",
    );
    if (F || this.cfg.page.mac.frames[M.open]?.[this.w().tab]) {
      this.pass(F, e.deltaY * (e.deltaMode ? 18 : 1));
      return;
    }
    M.rub = (t - (M.rt || 0) > 420 ? 0 : M.rub) + Math.abs(e.deltaY);
    M.rt = t;
    if (M.rub > 240) {
      M.rub = 0;
      M.key = false;
      this.shut();
    }
  };

  /* scrolling over the title bar, the tabs or the list scrolls the app next to it */
  pass(F, dy) {
    try {
      const c = F.contentWindow,
        d = c.document;
      let x = d.scrollingElement;
      if (x.scrollHeight <= x.clientHeight + 1)
        x = [...d.querySelectorAll("main, section, div")]
          .filter(
            (q) =>
              q.scrollHeight > q.clientHeight + 1 &&
              q.clientHeight &&
              /auto|scroll/.test(c.getComputedStyle(q).overflowY),
          )
          .sort((a, b) => b.clientHeight * b.clientWidth - a.clientHeight * a.clientWidth)[0];
      if (x) x.scrollBy({ top: dy, behavior: "instant" });
    } catch (e) {}
  }

  rubDown = (e) => {
    this.mac().ty = e.touches[0].clientY;
  };

  rubMove = (e) => {
    const M = this.mac();
    if (M.phase !== "open" || M.ty === undefined || (e.target.closest && e.target.closest(".scrolls,.sos"))) return;
    const b = this.el.getBoundingClientRect();
    if (Math.abs(e.touches[0].clientY - M.ty) / b.height > 0.16) {
      M.ty = undefined;
      M.key = false;
      this.shut();
    }
  };

  typed = (e) => {
    this.halt();
    if (e.key === "Escape" && this.mac().open >= 0) {
      e.preventDefault();
      e.stopPropagation();
      if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
      this.mac().key = true;
      this.shut();
    }
  };

  /* the real screens: every project keeps its own pages, unpacked when their tab is first opened */
  async pack(k) {
    const C = this.packs || (this.packs = {});
    if (!C[k])
      C[k] = (async () => {
        const r = await fetch(this.cfg.page.mac.packs[k]);
        if (!r.ok) throw new Error("missing");
        return r.text();
      })();
    try {
      return await C[k];
    } catch (e) {
      delete C[k];
      throw e;
    }
  }

  async fill(then) {
    const M = this.mac(),
      D = this.cfg.page.mac,
      R = this.nodes(),
      i = M.open,
      L = D.frames[i];
    if (!L) return;
    const k = L[Math.min(this.w().tab, L.length - 1)];
    if (!k) return;
    let h,
      n = 0;
    try {
      h = await this.pack(k);
    } catch (e) {
      if (M.open === i) {
        M.ready = true;
        this.put({ lostR: true });
        if (M.held) this.free();
      }
      return;
    }
    const go = () => {
      if (M.open !== i) return;
      if (M.phase === "opening") {
        this.later(go, 30);
        return;
      }
      const f = R.wins.querySelector(`.m-frame[data-k="${k}"]`);
      if (!f) {
        if (n++ < 40) this.later(go, 30);
        return;
      }
      if (f.srcdoc) {
        if (then) then(f.contentWindow);
        return;
      }
      f.onload = () => {
        const c = f.contentWindow;
        try {
          c.addEventListener(
            "keydown",
            (e) => {
              if (
                e.key === "Escape" &&
                !c.document.querySelector("dialog[open], .modal-backdrop.show, #relay-dialog")
              ) {
                this.mac().key = true;
                this.shut();
              }
            },
            true,
          );
          c.openApp = (q) => {
            const a = L.findIndex((x) => x && x.endsWith("_app"));
            if (a >= 0) {
              this.put({ tab: a });
              this.fill((v) => {
                if (v.show) v.show(q);
              });
            }
          };
          c.onshow2 = (p) => {
            const o = { pg: p };
            if (D.roles[i]) {
              const r = D.roles[i].findIndex((x) => x.includes(p));
              if (r >= 0) {
                o.tab = r;
                this.see(r);
              }
            }
            this.put(o);
          };
          if (D.roles[i] && this.w().tab) c.show(D.roles[i][this.w().tab][0]);
          else if (c.now) this.put({ pg: c.now() });
        } catch (e) {}
        if (then) then(c);
        const up = () =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              if (M.open !== i) return;
              M.ready = true;
              if (M.held) this.free();
            }),
          );
        try {
          Promise.race([c.document.fonts.ready, new Promise((q) => this.later(q, 500))]).then(up);
        } catch (e) {
          up();
        }
      };
      f.srcdoc = h;
    };
    go();
  }

  tab = (j) => () => {
    const M = this.mac(),
      D = this.cfg.page.mac,
      r = D.roles[M.open];
    if (M.open < 0 || M.phase !== "open") return;
    if (M.held) this.free();
    this.put({ tab: j });
    this.see(j);
    this.fill(
      r
        ? (c) => {
            if (c.now && !r[j].includes(c.now())) c.show(r[j][0]);
          }
        : null,
    );
  };

  see(j) {
    const b = this.nodes().wins.querySelectorAll(".m-roles .m-tab")[j],
      p = b && b.parentElement;
    if (p)
      p.scrollTo({
        left: b.offsetLeft - (p.clientWidth - b.offsetWidth) / 2,
        behavior: this.calm() ? "auto" : "smooth",
      });
  }

  page2 = (k) => () =>
    this.fill((c) => {
      if (c.show) c.show(k);
    });

  /* Switch simulator: what the real program answered, kept word for word */
  async boot() {
    const R = this.nodes(),
      w = this.w();
    try {
      this.rec = this.rec || (await (await fetch(this.cfg.page.mac.rec)).json());
    } catch (e) {
      this.put({ lostX: true });
      return;
    }
    this.sim = { st: "calm", mode: 0, q: [], run: false, n: (this.sim ? this.sim.n : 0) + 1 };
    let n = 0;
    const go = () => {
      const o = R.wins.querySelector(".m-out");
      if (!o) {
        if (n++ < 20) this.later(go, 30);
        return;
      }
      o.textContent = "";
      this.say(this.rec.boot, 0);
      this.tell();
    };
    go();
  }

  tell() {
    const p = this.nodes().wins.querySelector(".m-prompt");
    if (p) p.textContent = this.rec.prompt[this.sim.mode];
  }

  paint(line) {
    const d = document.createElement("div");
    let c = "";
    line.split(/(\x1b\[[0-9;]*m)/).forEach((s) => {
      const e = /^\x1b\[([0-9;]*)m$/.exec(s);
      if (e) {
        const v = e[1].split(";");
        c = v.includes("0") || v[0] === "" ? "" : (c + " " + v.map((x) => "c" + x).join(" ")).trim();
        return;
      }
      if (!s) return;
      const q = document.createElement("span");
      if (c) q.className = c;
      q.textContent = s;
      d.appendChild(q);
    });
    if (!d.childNodes.length) d.textContent = " ";
    if (/^(\x1b\[\d+m)?([A-Z][a-z]{2} \d+ [\d:.]+: )?%|^  \S.* .* .* .* .* /.test(line) && !/ {3}/.test(line.trim()))
      d.className = "long";
    return d;
  }

  say(text, ms, then) {
    const o = this.nodes().wins.querySelector(".m-out"),
      me = this.sim,
      L = text === "" ? [] : text.split("\n");
    if (!o) return;
    let i = 0;
    const step = () => {
      if (this.sim !== me || !o.isConnected) return;
      const k = ms ? 1 : L.length;
      for (let j = 0; j < k && i < L.length; j++) o.appendChild(this.paint(L[i++]));
      o.scrollTop = o.scrollHeight;
      if (i < L.length) this.later(step, ms);
      else if (then) then();
    };
    step();
  }

  ask(raw) {
    const s = this.sim;
    if (!s) return;
    s.q.push(raw);
    if (!s.run) this.reply();
  }

  reply() {
    const s = this.sim,
      X = this.rec;
    if (!s.q.length) {
      s.run = false;
      return;
    }
    s.run = true;
    const raw = s.q.shift().trim(),
      o = this.nodes().wins.querySelector(".m-out");
    if (!o) return;
    o.appendChild(this.paint(X.prompt[s.mode] + " " + raw));
    o.lastChild.firstChild.className = "said";
    o.scrollTop = o.scrollHeight;
    const next = () => this.later(() => this.reply(), 90),
      ab = {
        sh: "show",
        conf: "configure",
        t: "terminal",
        int: "interface",
        ints: "interfaces",
        stat: "status",
        wr: "write",
        shut: "shutdown",
        att: "attack",
        sim: "simulate",
        ex: "exit",
        addr: "address-table",
        br: "brief",
      };
    let c = raw
      .toLowerCase()
      .replace(/\s+/g, " ")
      .split(" ")
      .map((k) => ab[k] || k)
      .join(" ")
      .replace(/(gigabitethernet|gig|gi) ?(\d\/\d+)/g, "gi$2")
      .replace("show interface ", "show interfaces ")
      .replace(/^show mac$/, "show mac address-table")
      .replace(/^show vlan$/, "show vlan brief")
      .replace(/^show interfaces$/, "show interfaces status");
    const say = (t, ms) => {
      this.say(t, ms || 0, () => {
        this.tell();
        next();
      });
    };
    if (!c) {
      next();
      return;
    }
    if (s.mode) {
      if (c === "end" || c === "exit") {
        s.mode = c === "end" ? 0 : s.mode - 1;
        say("");
        return;
      }
      if (s.mode === 1 && c === "interface gi0/2") {
        s.mode = 2;
        say("");
        return;
      }
      if (s.mode === 2 && (c === "shutdown" || c === "no shutdown")) {
        if (c === "no shutdown") s.st = "fixed";
        say(X.conf[c], 70);
        return;
      }
    } else {
      if (c === "configure terminal") {
        s.mode = 1;
        say(X.conf[c]);
        return;
      }
      if (/^attack simulate mac-flood/.test(c)) {
        s.st = "hit";
        say(X.flood, 85);
        return;
      }
      if (/^attack simulate arp-spoof/.test(c)) {
        say(X.arp, 30);
        return;
      }
      if (c === "clear" || c === "cls") {
        o.textContent = "";
        next();
        return;
      }
      if (X.any[c] !== undefined) {
        say(X.any[c]);
        return;
      }
      if (X[s.st][c] !== undefined) {
        say(X[s.st][c], 9);
        return;
      }
      if (/^explain /.test(c)) {
        const k = c.slice(8),
          f = Object.keys(X.explain).find((q) => q === k) || Object.keys(X.explain).find((q) => q.startsWith(k));
        if (f) {
          say("\n" + f + ":\n  " + X.explain[f] + "\n");
          return;
        }
      }
    }
    if (X.words.includes(c.split(" ")[0]))
      say("This window only keeps some of the program’s answers. The whole thing is on GitHub.");
    else say("% Invalid input detected at '^' marker.\n" + raw + "\n^");
  }

  enterCmd = (e) => {
    if (e.key !== "Enter") return;
    const v = e.currentTarget.value;
    e.currentTarget.value = "";
    this.ask(v);
  };

  chip = (list) => () => {
    if (this.sim && !this.sim.run) list.forEach((c) => this.ask(c));
  };

  /* only for taking the pictures the windows pour out as */
  posed(p) {
    const M = this.mac(),
      R = this.nodes();
    M.pose = p;
    M.open = p.open;
    M.phase = "open";
    M.used = true;
    M.t1 = 1e15;
    Object.assign(
      this.w(),
      {
        tab: 0,
        pg: "",
        met: true,
        touched: true,
        tidy: false,
        dark: false,
        seat: 0,
        tv: false,
        night: false,
        um: 1,
        next: 1e12,
      },
      p.w,
    );
    R.wins.style.visibility = "visible";
    this.put({});
    if (p.open === 4) this.boot();
    const Q = this.cfg.page.mac.roles[p.open];
    this.fill(Q ? (c) => c.show && c.show(Q[this.w().tab][0]) : null);
  }
}
