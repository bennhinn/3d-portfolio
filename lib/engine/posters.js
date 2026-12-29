// Posters: the matatu at night and the posters on it.
import Work from "./work";
import { load } from "../load";

export default class Posters extends Work {
  /* ---------------- Posters: the matatu ---------------- */
  way() {
    return (
      this.wy || (this.wy = { show: -1, want: -1, s: -1, phase: "home", open: -1, off: {}, n: 0, cap: -1, flash: 0 })
    );
  }

  bay() {
    if (this.by && this.by.sec.isConnected) return this.by;
    const r = this.el && this.el.querySelector(".road");
    if (!r) return null;
    const g = (c) => r.querySelector(c),
      E = this.el;
    if (!E.__kept) {
      E.__kept = true;
      E.addEventListener("scroll", () => {
        const Y = this.way();
        if (Y.phase !== "home" && Y.lock !== undefined && Math.abs(E.scrollTop - Y.lock) > 1) E.scrollTop = Y.lock;
      });
    }
    g(".r-print").addEventListener("wheel", (e) => e.preventDefault(), { passive: false });
    return (this.by = {
      sec: r,
      cv: g(".r-film"),
      first: g(".r-first"),
      hint: g(".r-hint"),
      cap: g(".r-cap"),
      nose: g(".r-nose"),
      flash: r.querySelectorAll(".r-flash"),
      see: Array.from(r.querySelectorAll(".r-see")),
      rear: g(".r-see2"),
      print: g(".r-print"),
      sheet: g(".r-sheet"),
      pic: g(".r-pic"),
      veil: g(".r-veil"),
      side: g(".r-side"),
      inks: Array.from(r.querySelectorAll(".r-ink")),
      plates: Array.from(r.querySelectorAll(".r-plate")),
      minis: Array.from(r.querySelectorAll(".r-mini")),
      strips: E.getElementsByClassName("r-strip"),
      backs: E.getElementsByClassName("r-back"),
      leds: E.getElementsByClassName("r-led"),
    });
  }

  /* how far along the road: which picture of the film, and which poster is in the middle window */
  along(sc) {
    const R = this.cfg.page.road,
      p = sc - R.y,
      A = R.at,
      last = R.last,
      calm = this.calm();
    let s = R.from,
      t;
    const roll = (x) => {
      const n = Math.floor(x),
        f = x - n,
        e = Math.max(0, Math.min(1, (f - 0.16) / 0.68));
      return n + e * e * (3 - 2 * e);
    };
    if (calm) {
      if (p < A[2] - R.step / 2) return { t: 29, s };
      if (p < A[3] + R.step / 2)
        return { t: "c", s: Math.max(R.from, Math.min(last, R.from + Math.round((p - A[2]) / R.step))) };
      return { t: 101, s: last };
    }
    if (p < A[1]) t = 29 * this.seg(p, R.lead, A[0]);
    else if (p < A[2]) t = 30 + 27 * this.seg(p, A[1], A[2]);
    else if (p < A[3]) {
      s = R.from + roll((p - A[2]) / R.step);
      t = "c";
    } else {
      s = last;
      t = p < A[4] ? 82 + 19 * this.seg(p, A[3], A[4]) : 101 + 18 * this.seg(p, A[5], A[6]);
    }
    return { t, s };
  }

  frame(t, s) {
    const R = this.cfg.page.road,
      L = R.t;
    if (t === "c") {
      const n = R.loop.length,
        r = ((s % 1) + 1) % 1;
      return R.loop[(Math.round(r * n) + n - 1) % n];
    }
    let a = 0,
      b = L.length - 1;
    while (a < b) {
      const m = (a + b) >> 1;
      if (L[m][0] < t) a = m + 1;
      else b = m;
    }
    return a > 0 && t - L[a - 1][0] < L[a][0] - t ? L[a - 1][1] : L[a][1];
  }

  async tape() {
    if (this.tp) return;
    const R = this.cfg.page.road,
      F = (this.tp = { raw: [], bmp: new Map(), wait: new Set(), low: null });
    const im = new Image();
    im.onload = () => {
      F.low = im;
      F.fresh = true;
    };
    im.src = R.low;
    for (const u of R.packs) {
      try {
        const j = await load(u);
        Object.keys(j).forEach((k) => {
          F.raw[+k] = j[k];
        });
        F.fresh = true;
      } catch (e) {}
    }
  }

  ready(i, dir) {
    const F = this.tp,
      R = this.cfg.page.road,
      loop = R.loop,
      c = loop.indexOf(i),
      n = R.n,
      want = [i],
      add = (k) => {
        if (k >= 0 && k < n) want.push(k);
      };
    for (let d = 1; d < 9; d++) {
      if (c >= 0) {
        want.push(loop[(c + dir * d + loop.length * 9) % loop.length]);
        if (d < 4) want.push(loop[(c - dir * d + loop.length * 9) % loop.length]);
      } else {
        add(i + dir * d);
        if (d < 4) add(i - dir * d);
      }
    }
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
            if (F.bmp.size > 18) {
              const keep = F.keep || [];
              for (const q of F.bmp.keys())
                if (!keep.includes(q) && q !== k) {
                  F.bmp.get(q).close();
                  F.bmp.delete(q);
                  break;
                }
            }
          })
          .catch(() => F.wait.delete(k));
      });
    F.keep = want;
  }

  /* the sheet of posters slides behind the three windows, and the lit names ride above them */
  fill2(Y, B, s) {
    const R = this.cfg.page.road,
      near = (i) => Math.abs(i - s) < 3.6;
    for (const e of B.strips) {
      const tr = e.firstElementChild;
      tr.style.transform = `translate3d(${(s * R.pitch).toFixed(2)}px, 0, 0)`;
      for (const im of tr.children) {
        const i = +im.dataset.i,
          on = near(i);
        if (on && !im.src) im.src = im.dataset.src;
        im.style.visibility = Math.abs(i - s) < 2.2 && Y.out !== +im.dataset.k ? "inherit" : "hidden";
      }
      if (e.lastElementChild !== tr)
        e.lastElementChild.style.transform = `translate3d(${((((s % 1) * 2320 + 5200) % 2320) - 580).toFixed(1)}px, 0, 0)`;
    }
    for (const e of B.leds) e.firstElementChild.style.transform = `translate3d(${Math.round(s * 130) * 4}px, 0, 0)`;
    for (const e of B.backs) {
      const im = e.firstElementChild;
      if (!im.src && s > R.last - 3) im.src = im.dataset.src;
      im.style.visibility = Y.out === 18 ? "hidden" : "inherit";
    }
  }

  hangOn(e, w, h, q) {
    const C = this.cfg;
    let a = 0;
    for (let i = 0; i < 4; i++) {
      const p = q[i],
        r = q[(i + 1) % 4];
      a += p[0] * C.W * r[1] * C.H - r[0] * C.W * p[1] * C.H;
    }
    const on = a > 60;
    e.style.visibility = on ? "visible" : "hidden";
    if (on)
      e.style.transform = this.pin(
        w,
        h,
        q.map((p) => [p[0] * C.W, p[1] * C.H]),
      );
    return on;
  }

  roadFlow(sc) {
    const Y = this.way(),
      B = this.bay(),
      m = this.model(),
      R = this.cfg.page.road,
      C = this.cfg,
      calm = this.calm(),
      t = performance.now();
    if (!B) return;
    const F = this.tp;
    m.mac = Y.phase !== "home" || (sc < R.y - C.H * 0.55 && m.mac);
    const { t: T, s } = this.along(calm || m.sy === undefined ? sc : m.sy),
      want = this.frame(T, s),
      dir = want >= Y.want ? 1 : -1;
    if (F) this.ready(want, T === "c" ? (s >= Y.s ? 1 : -1) : dir);
    let show = Y.show;
    if (F && (want !== Y.want || F.fresh)) {
      const has = (i) => F.bmp.has(i);
      if (has(want)) show = want;
      else {
        let best = -1;
        if (T !== "c")
          for (let d = 1; d < 4 && best < 0; d++) best = has(want - d) ? want - d : has(want + d) ? want + d : -1;
        else if (R.loop.includes(Y.show) && has(Y.show)) best = Y.show;
        show = best >= 0 ? best : F.low ? want : Y.show;
      }
      const b = F.bmp.get(show);
      if (show !== Y.show || F.fresh || Y.soft) {
        if (b || F.low) {
          const X = B.cv.getContext("2d");
          if (b) X.drawImage(b, 0, 0, B.cv.width, B.cv.height);
          else {
            const [w, h, n] = R.cell;
            X.drawImage(F.low, (show % n) * w, Math.floor(show / n) * h, w, h, 0, 0, B.cv.width, B.cv.height);
          }
          Y.soft = !b;
          if (B.first) {
            B.first.remove();
            B.first = null;
          }
          Y.drew = true;
        }
      }
      F.fresh = false;
    }
    Y.want = want;
    const n = B.strips.length * 100 + B.backs.length * 10 + B.leds.length,
      redo = n !== Y.n || Y.redo;
    Y.n = n;
    Y.redo = false;
    if (m.near && !m.mac) {
      const c = this.el.querySelector(".r-film2");
      if (c && (show !== Y.show || redo || Y.soft || !c.__on)) {
        c.__on = true;
        c.getContext("2d").drawImage(B.cv, 0, 0, c.width, c.height);
      }
    }
    if (show < 0) show = 0;
    if (show !== Y.show || redo) {
      Y.show = show;
      const q = R.q[show],
        row = [q.p0[0], q.p2[1], q.p2[2], q.p0[3]];
      let on = false;
      for (const e of B.strips) on = this.hangOn(e, R.wide, R.tall, row);
      for (const e of B.leds) this.hangOn(e, 1525, 52, q.led);
      let bk = false;
      for (const e of B.backs) bk = this.hangOn(e, R.tall, R.tall, q.back);
      const mid = on && q.p1[0][0] > -0.2 && q.p1[1][0] < 1.2;
      const over = (b, yes, k) => {
        const v = yes && this.hangOn(b, R.tall, R.tall, k);
        b.disabled = !v;
        if (!v) b.style.visibility = "hidden";
      };
      B.see.forEach((b, j) => over(b, on && mid, q["p" + j]));
      over(B.rear, bk && q.back[1][0] - q.back[0][0] > 0.06 && q.back[1][0] > 0.1, q.back);
      const f = T !== "c" && T >= 26 && T < 36;
      B.nose.style.visibility = f ? "visible" : "hidden";
      const xs = q.nose.map((p) => p[0] * C.W),
        ys = q.nose.map((p) => p[1] * C.H);
      B.nose.style.transform = `translate(${Math.min(...xs).toFixed(1)}px, ${Math.min(...ys).toFixed(1)}px)`;
      B.nose.style.width = (Math.max(...xs) - Math.min(...xs)).toFixed(1) + "px";
      B.nose.style.height = (Math.max(...ys) - Math.min(...ys)).toFixed(1) + "px";
      B.flash.forEach((e, i) => {
        e.style.transform = `translate(${(q.lamps[i][0] * C.W).toFixed(1)}px, ${(q.lamps[i][1] * C.H).toFixed(1)}px)`;
      });
      B.hint.style.opacity = T !== "c" && T < 101 ? (this.seg(T, 23, 28) * (1 - this.seg(T, 31, 35))).toFixed(2) : 0;
    }
    if (s !== Y.s || redo) {
      this.fill2(Y, B, s);
      Y.s = s;
    }
    const k = Math.round(s);
    if (k !== Y.cap) {
      Y.cap = k;
      B.see.forEach((b, j) => b.setAttribute("aria-label", `Open the poster ${R.list[this.whole(k + 1 - j)].name}`));
      if (B.cap) {
        if (k >= 0) {
          B.cap.children[0].textContent = R.list[k].name;
          B.cap.children[1].textContent = R.list[k].line;
        }
        B.cap.style.opacity = k >= 0 ? 1 : 0;
      }
      if (k >= 0)
        this.later(() => {
          if (Y.cap === k) this.plates(k).catch(() => {});
        }, 350);
    }
    const fl = Y.flash ? Math.max(0, 1 - (t - Y.flash) / 900) : 0;
    if (fl !== Y.fl) {
      Y.fl = fl;
      const v = fl && Math.floor((t - Y.flash) / 95) % 2 && t - Y.flash < 380 ? 0.15 : fl;
      B.flash.forEach((e) => {
        e.style.opacity = v.toFixed(2);
      });
    }
    if (Y.phase !== "home") this.printing(t, Y, B);
  }

  whole(i) {
    return (i + 18) % 18;
  }

  /* the horn */
  hoot = () => {
    const Y = this.way();
    Y.flash = performance.now();
    Y.redo = true;
    if (this.calm())
      this.later(() => {
        Y.flash = 0;
        this.setState({ f: this.state.f + 1 });
      }, 500);
    try {
      this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)();
      const ac = this.ac,
        t = ac.currentTime + 0.02;
      if (ac.state === "suspended") ac.resume();
      const out = ac.createGain(),
        lp = ac.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 2100;
      lp.Q.value = 0.7;
      out.gain.value = 0;
      lp.connect(out);
      out.connect(ac.destination);
      [
        [0, 0.12],
        [0.2, 0.12],
        [0.4, 0.62],
      ].forEach(([a, d]) => {
        out.gain.setValueAtTime(0.0001, t + a);
        out.gain.exponentialRampToValueAtTime(0.13, t + a + 0.018);
        out.gain.setValueAtTime(0.13, t + a + d);
        out.gain.exponentialRampToValueAtTime(0.0001, t + a + d + 0.07);
      });
      [311, 369.4, 466.2].forEach((f, i) => {
        const o = ac.createOscillator(),
          g = ac.createGain();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(f * 0.97, t);
        o.frequency.linearRampToValueAtTime(f, t + 0.05);
        g.gain.value = [0.5, 0.42, 0.3][i];
        o.connect(g);
        g.connect(lp);
        o.start(t);
        o.stop(t + 1.2);
      });
    } catch (e) {}
  };

  /* a poster comes off the side, and its four inks slide apart */
  async plates(i) {
    const K = this.pk || (this.pk = new Map());
    if (K.has(i)) return K.get(i);
    const job = (async () => {
      const b = await createImageBitmap(await (await fetch(this.cfg.page.road.list[i].src)).blob()),
        n = 840,
        c = document.createElement("canvas");
      c.width = c.height = n;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(b, 0, 0, n, n);
      b.close && b.close();
      const d = x.getImageData(0, 0, n, n),
        D = d.data;
      const P = [0, 1, 2, 3].map(() => new ImageData(n, n)),
        U = P.map((p) => new Uint32Array(p.data.buffer)),
        I = new Uint32Array(256),
        Kk = new Uint8Array(256);
      for (let v = 1; v < 256; v++) {
        Kk[v] = Math.ceil(255 * Math.pow(v / 255, 0.55));
        I[v] = Math.round(65280 / Kk[v]);
      }
      for (let p = 0, q = 0; q < U[0].length; p += 4, q++) {
        const r = D[p],
          g = D[p + 1],
          bl = D[p + 2],
          k = r > g ? (r > bl ? r : bl) : g > bl ? g : bl,
          z = I[k];
        const a = k ? Math.min(255, (r * z + 128) >> 8) : 255,
          e = k ? Math.min(255, (g * z + 128) >> 8) : 255,
          f = k ? Math.min(255, (bl * z + 128) >> 8) : 255;
        U[0][q] = 0xffffff00 | a;
        U[1][q] = 0xffff00ff | (e << 8);
        U[2][q] = 0xff00ffff | (f << 16);
        const kk = Kk[k];
        U[3][q] = 0xff000000 | (kk << 16) | (kk << 8) | kk;
      }
      return P;
    })();
    K.set(i, job);
    job.catch(() => K.delete(i));
    while (K.size > 4) K.delete(K.keys().next().value);
    return job;
  }

  async ink(i) {
    const Y = this.way(),
      B = this.bay(),
      P = await this.plates(i);
    if (Y.open !== i) return;
    B.plates.forEach((c, j) => {
      c.width = c.height = P[j].width;
      c.getContext("2d").putImageData(P[j], 0, 0);
    });
    B.minis.forEach((c, j) => {
      const X = c.getContext("2d");
      X.imageSmoothingQuality = "high";
      X.drawImage(B.plates[j], 0, 0, c.width, c.height);
    });
    B.sheet.classList.add("inked");
  }

  corner(i) {
    const R = this.cfg.page.road,
      Y = this.way(),
      q = R.q[Math.max(0, Y.show)],
      s = Math.round(Y.s);
    return i === 18 ? q.back : i === this.whole(s + 1) ? q.p0 : i === this.whole(s - 1) ? q.p2 : q.p1;
  }

  see0 = (j) => (e) => {
    const Y = this.way();
    if (j === 3) this.take(18, e, 3);
    else if (Y.cap >= 0 || Y.s >= 0) this.take(this.whole(Math.round(Y.s) + 1 - j), e, j);
  };

  take(i, e, j) {
    const Y = this.way(),
      B = this.bay(),
      R = this.cfg.page.road,
      L = R.list[i];
    if (Y.phase !== "home" || !B) return;
    this.trip = null;
    Y.open = i;
    Y.key = e.detail === 0;
    Y.from = j;
    Y.phase = "opening";
    Y.t0 = Y.opened0 = performance.now();
    Y.q = this.corner(i);
    Y.lock = this.el.scrollTop;
    Y.off = {};
    Y.out = i;
    Y.redo = true;
    this.el.style.overflowY = "hidden";
    const m = this.model();
    m.sy = this.top();
    B.sheet.classList.remove("inked");
    B.pic.src = L.src;
    B.print.style.visibility = "visible";
    B.print.inert = false;
    this.ink(i).catch(() => {});
    this.put({ pr: i, off: {} });
    if (this.calm()) {
      this.printing(1e15, Y, B);
    }
  }

  leave2 = (e) => {
    const Y = this.way(),
      B = this.bay();
    if (Y.phase !== "open") return;
    if (e && e.detail === 0) Y.key = true;
    this.film0();
    Y.phase = "closing";
    Y.t0 = performance.now();
    Y.q = this.corner(Y.open);
    Y.off = {};
    this.put({ off: {} });
    if (this.calm()) this.printing(1e15, Y, B);
  };

  gone2() {
    const Y = this.way(),
      B = this.bay(),
      i = Y.open;
    B.print.style.visibility = "hidden";
    B.print.inert = true;
    Y.phase = "home";
    Y.open = -1;
    Y.out = -1;
    Y.lock = undefined;
    Y.redo = true;
    this.el.style.overflowY = "auto";
    B.pic.removeAttribute("src");
    this.put({ pr: -1, off: {} });
    if (Y.key) {
      const b = i === 18 ? B.rear : B.see[Y.from < 3 ? Y.from : 1];
      this.later(() => b && b.focus({ preventScroll: true }), 40);
    }
  }

  /* where the page stands for each poster */
  stand(i) {
    const R = this.cfg.page.road;
    return Math.round(
      R.y + (i === 18 ? (R.at[4] + R.at[5]) / 2 : R.at[2] + (Math.max(R.from, Math.min(R.last, i)) - R.from) * R.step),
    );
  }

  step2 = (d) => () => {
    const Y = this.way();
    if (Y.phase !== "open") return;
    this.film0();
    const i = (Y.open + d + 19) % 19,
      B = this.bay(),
      R = this.cfg.page.road,
      m = this.model();
    Y.open = i;
    Y.out = i;
    Y.off = {};
    Y.lock = this.stand(i);
    this.el.scrollTop = Y.lock;
    m.sy = this.top();
    Y.redo = true;
    Y.from = i === 18 ? 3 : i < R.from ? 2 : i > R.last ? 0 : 1;
    B.pic.src = R.list[i].src;
    B.sheet.classList.remove("inked");
    Y.swap = performance.now();
    Y.dir = d;
    this.ink(i).catch(() => {});
    this.put({ pr: i, off: {} });
  };

  lift = (k) => () => {
    const Y = this.way(),
      o = Object.assign({}, this.w().off);
    o[k] = !o[k];
    Y.off = o;
    this.put({ off: o });
  };

  keys2 = (e) => {
    const Y = this.way();
    if (Y.phase === "home") return;
    const B = this.bay();
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
      Y.key = true;
      this.leave2();
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      this.step2(e.key === "ArrowRight" ? 1 : -1)();
    } else if (e.key === "Tab") {
      const L = Array.from(B.print.querySelectorAll("button")).filter((b) => b.offsetWidth),
        a = L.indexOf(document.activeElement);
      if (e.shiftKey ? a <= 0 : a === L.length - 1) {
        e.preventDefault();
        L[e.shiftKey ? L.length - 1 : 0].focus();
      }
    }
  };

  rub2 = (e) => {
    const Y = this.way(),
      t = performance.now();
    if (Y.phase !== "open") return;
    Y.rub = (t - (Y.rt || 0) > 420 ? 0 : Y.rub || 0) + Math.abs(e.deltaY);
    Y.rt = t;
    if (Y.rub > 260) {
      Y.rub = 0;
      Y.key = false;
      this.leave2();
    }
  };

  down2 = (e) => {
    this.way().tx = [e.touches[0].clientX, e.touches[0].clientY];
  };

  move2 = (e) => {
    const Y = this.way(),
      p = Y.tx,
      b = this.el.getBoundingClientRect();
    if (!p || Y.phase !== "open") return;
    const dx = (e.touches[0].clientX - p[0]) / b.width,
      dy = (e.touches[0].clientY - p[1]) / b.height;
    if (Math.abs(dx) > 0.18 && Math.abs(dx) > Math.abs(dy)) {
      Y.tx = null;
      this.step2(dx < 0 ? 1 : -1)();
    } else if (dy > 0.13) {
      Y.tx = null;
      Y.key = false;
      this.leave2();
    }
  };

  printing(t, Y, B) {
    const G = this.cfg.page.road.print,
      C = this.cfg,
      ss = (a) => a * a * (3 - 2 * a),
      out3 = (a) => 1 - Math.pow(1 - a, 3),
      op = Y.phase === "opening",
      cl = Y.phase === "closing",
      u = this.seg(t, Y.t0, Y.t0 + (cl ? 460 : 620)),
      v = op ? ss(u) : cl ? 1 - ss(this.seg(t, Y.t0 + 120, Y.t0 + 560)) : 1;
    const flat = [
        [G.x, G.y],
        [G.x + G.s, G.y],
        [G.x + G.s, G.y + G.s],
        [G.x, G.y + G.s],
      ],
      V = this.props.fit,
      z = V.z.posters / V.u,
      low = this.cfg.H < this.cfg.W ? Math.max(0, Math.min(14 * V.z.posters, (C.H * V.z.posters - V.H) / 2)) : 0,
      q = Y.q.map((p, i) => {
        const x = (0.5 + (p[0] - 0.5) * z) * C.W,
          y = (0.5 + (p[1] - 0.5) * z) * C.H + (z === 1 ? 0 : low / V.u);
        return [x + (flat[i][0] - x) * v, y + (flat[i][1] - y) * v - Math.sin(v * Math.PI) * 26];
      });
    const w = Y.swap ? this.seg(t, Y.swap, Y.swap + 380) : 1,
      sx = w < 1 && !this.calm() ? (1 - out3(w)) * 70 * Y.dir : 0;
    B.sheet.style.transform = v === 1 ? `translate(${(G.x + sx).toFixed(1)}px, ${G.y}px)` : this.pin(G.s, G.s, q);
    B.sheet.style.opacity = w < 1 ? Math.min(1, 0.15 + w * 1.4).toFixed(2) : 1;
    B.veil.style.opacity = v.toFixed(3);
    const a0 = op ? Y.t0 + 560 : Y.swap ? Y.swap + 90 : 0;
    let done = true;
    B.inks.forEach((b, j) => {
      const g = cl ? 1 - this.seg(t, Y.t0, Y.t0 + 200) : this.calm() ? 1 : this.seg(t, a0 + j * 75, a0 + j * 75 + 560),
        e = out3(g),
        I = G.inks[j];
      if (g < 1) done = false;
      const k = 1 + (G.s / G.i - 1) * (1 - e),
        x = (G.x - I[0]) * (1 - e),
        y = (G.y - I[1]) * (1 - e);
      b.style.transform = `translate(${(I[0] + (cl ? 0 : x)).toFixed(1)}px, ${(I[1] + (cl ? 0 : y)).toFixed(1)}px) scale(${(cl ? 1 : k).toFixed(4)})`;
      b.style.opacity = cl ? g.toFixed(2) : Math.min(1, g * 5).toFixed(2);
      if (!cl) b.lastElementChild.style.opacity = this.seg(g, 0.6, 1).toFixed(2);
    });
    B.side.style.opacity = cl
      ? (1 - this.seg(t, Y.t0, Y.t0 + 180)).toFixed(2)
      : this.calm()
        ? 1
        : this.seg(t, Y.opened0 + 760, Y.opened0 + 1080).toFixed(2);
    if (op && u >= 1) {
      Y.phase = "open";
      Y.t0 -= 0;
      Y.swap = 0;
      Y.opened = Y.t0;
      if (!Y.focus0)
        this.later(() => {
          const b = B.print.querySelector(".r-close");
          if (b) b.focus({ preventScroll: true });
        }, 30);
    }
    if (Y.phase === "open" && Y.opened && !this.calm()) {
      const a = Y.swap ? Y.swap + 90 : Y.opened + 560;
      B.inks.forEach((b, j) => {
        const g = this.seg(t, a + j * 75, a + j * 75 + 560),
          e = out3(g),
          I = G.inks[j],
          k = 1 + (G.s / G.i - 1) * (1 - e);
        b.style.transform = `translate(${(I[0] + (G.x - I[0]) * (1 - e)).toFixed(1)}px, ${(I[1] + (G.y - I[1]) * (1 - e)).toFixed(1)}px) scale(${k.toFixed(4)})`;
        b.style.opacity = Math.min(1, g * 5).toFixed(2);
        b.lastElementChild.style.opacity = this.seg(g, 0.6, 1).toFixed(2);
      });
    }
    if (cl && t > Y.t0 + 560) this.gone2();
  }

  /* one of them also moves */
  clip = () => {
    const B = this.bay(),
      v = B.print.querySelector(".r-clip");
    if (this.w().clip) {
      this.film0();
      return;
    }
    this.put({ clip: true });
    v.src = this.cfg.page.road.clip;
    v.play().catch(() => this.put({ clip: false }));
  };

  film0() {
    const B = this.bay(),
      v = B && B.print.querySelector(".r-clip");
    if (v && this.w().clip) {
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
    if (this.w().clip) this.put({ clip: false });
  }

  posters() {
    const w = this.w(),
      R = this.cfg.page.road,
      i = w.pr === undefined ? -1 : w.pr,
      L = R.list[Math.max(0, i)],
      off = w.off || {},
      o = {
        prOn: i >= 0,
        prName: L.name,
        prLine: L.line,
        prSay: `Poster: ${L.name}`,
        prNum: `${Math.max(0, i) + 1} of 19`,
        prMoves: i === R.moves,
        prClip: !!w.clip,
        prStill: !w.clip,
        prClipSay: w.clip ? "Back to the poster" : "Watch it move",
        tvOn: w.clip ? "inherit" : "hidden",
        prCls: w.clip ? "r-print tv" : "r-print",
        clip0: this.clip,
        hoot: this.hoot,
        shut2: this.leave2,
        back2: this.step2(-1),
        next2: this.step2(1),
        keys2: this.keys2,
        rub2: this.rub2,
        down2: this.down2,
        move2: this.move2,
        see3: this.see0(3),
      };
    [0, 1, 2].forEach((j) => {
      o["see" + j] = this.see0(j);
    });
    ["c", "m", "y", "k"].forEach((k) => {
      o["ink_" + k] = this.lift(k);
      o["on_" + k] = off[k] ? "false" : "true";
      o["op_" + k] = off[k] ? 0 : 1;
    });
    return o;
  }
}
