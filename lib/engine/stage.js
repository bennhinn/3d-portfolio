// The page itself: the frame loop, scrolling, the glass cursor and the hero.
import Letters from "./letters";

/* The head and the things around it are first drawn from one small still each. The sheets that let them turn are far
   heavier, so they are fetched once the page has been drawn, and nothing turns before its own sheet is here. */
const HEADS = [1, 2, 3, 4, 5, 6].map((n) => `/hero/head-${n}.webp`),
  FRONT = 2,
  SHUT = 5;

export default class Stage extends Letters {
  cfg = this.props.cfg;

  state = { g: -1, lit: -1, f: 0 };

  model() {
    const C = this.cfg;
    if (!this.m)
      this.m = {
        lean: 0,
        vl: 0,
        roll: 0,
        vr: 0,
        hy: 0,
        vy: 0,
        rise: 0,
        vq: 0,
        look: 0,
        mx: C.W / 2,
        my: C.H / 2,
        last: -1e9,
        boost: {},
        shut: false,
        w: C.rows.map((r) => r.text.split("").map((c) => this.base(c))),
        v: C.rows.map((r) => r.text.split("").map(() => 0)),
        tall: null,
        vt: [0, 0, 0, 0, 0],
      };
    if (!this.m.tall) {
      this.m.tall = [0, 0, 0, 0, 0].map(() => C.rows[1].h);
      for (let n = 0; n < 3; n++) this.m.tall = this.room(this.layout()[1]).map((h) => Math.min(h, C.rows[1].h));
    }
    return this.m;
  }

  componentDidMount() {
    this.mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.timers = [];
    this.onMq = () => {
      if (this.mq.matches) {
        this.stop();
        const w = this.m && this.m.jobs;
        this.m = null;
        this.model().jobs = w;
        this.hv = null;
        this.av = null;
        this.ws = null;
        this.setState({ f: 0 });
      } else this.start();
    };
    this.mq.addEventListener("change", this.onMq);
    if (!this.mq.matches) {
      const m = this.model();
      m.rise = 1;
      m.tall = m.tall.map(() => this.cfg.rows[1].h);
      m.hold = performance.now() + 800;
      m.blink = m.hold + 1900;
      this.start();
    }
    else this.setState({ f: 0 });
    const open = () => {
        this.open = true;
        this.av = null;
        this.fetchSheets();
        this.setState({ f: this.state.f + 1 });
      },
      whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(open, { timeout: 1500 }) : setTimeout(open, 200));
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    if (window.IntersectionObserver) {
      this.io = new IntersectionObserver((es) => {
        if (es[es.length - 1].isIntersecting && !this.mq.matches) this.start();
        else this.stop();
      });
      this.io.observe(document.documentElement);
    }
  }

  componentWillUnmount() {
    this.stop();
    if (this.io) this.io.disconnect();
    this.mq.removeEventListener("change", this.onMq);
    this.timers.forEach(clearTimeout);
  }

  /* address of a sheet: the moment it was ready, 0 while it is on its way, -1 if it never came */
  seen = {};
  kept = [];

  async sheet(src) {
    if (src in this.seen) return;
    this.seen[src] = 0;
    const i = new Image();
    i.fetchPriority = "low";
    i.src = src;
    try {
      await i.decode();
      this.kept.push(i);
      this.seen[src] = performance.now();
      if (src === HEADS[FRONT]) {
        const m = this.model();
        m.hold = Math.max(m.hold || 0, performance.now() - 900);
      }
    } catch (e) {
      this.seen[src] = -1;
    }
    this.av = null;
    this.fetchSheets();
    this.setState({ f: this.state.f + 1 });
  }

  /* the front of the head, then the things and the closed eyes, then the other rows once somebody is really here */
  fetchSheets() {
    if (!this.open) return;
    const m = this.model(),
      calm = this.calm();
    if (!calm) {
      this.sheet(HEADS[FRONT]);
      if (!this.seen[HEADS[FRONT]]) return;
      this.sheet(HEADS[SHUT]);
    }
    this.cfg.balls.forEach((b) => b.sheet && this.sheet(b.sheet));
    if (!calm && this.seen[HEADS[SHUT]] && (m.last > 0 || m.sc > 4)) HEADS.forEach((h) => this.sheet(h));
  }

  /* is this sheet here, and has it been for so many milliseconds? */
  has(src, ms = 0) {
    const at = this.seen[src];
    return at > 0 && (!ms || (this.model().now || 0) > at + ms);
  }

  /* how freely a thing may turn: not at all on its still, then more and more */
  yawFree(b) {
    if (this.calm()) return 1;
    if (!this.has(b.sheet)) return 0;
    const u = this.seg((this.model().now || 0) - this.seen[b.sheet], 300, 1200);
    return u * u * (3 - 2 * u);
  }

  /* one thing as a background, showing view n; the still stays underneath until the sheet has surely been drawn */
  view(b, n, z) {
    const still = `url(${b.still}) 0 0 / 100% 100% no-repeat`;
    if (!this.has(b.sheet)) return still;
    const px = (v) => v.toFixed(1) + "px",
      sheet = `url(${b.sheet}) ${px(-(n % 5) * z)} ${px(-Math.floor(n / 5) * z)} / ${px(5 * z)} ${px(4 * z)} no-repeat`;
    return this.calm() || this.has(b.sheet, 300) ? sheet : `${sheet}, ${still}`;
  }

  start() {
    if (!this.raf) this.raf = requestAnimationFrame((t) => this.tick(t));
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  tick(t) {
    this.ride(t);
    this.flow();
    this.fetchSheets();
    if (this.far()) {
      const q = this.model(),
        C = this.cfg;
      q.lean +=
        ((t - q.last > 2400 ? 0.5 * Math.sin(t / 1250) : Math.max(-1, Math.min(1, (q.mx / C.W - 0.5) * 2.2))) -
          q.lean) *
        0.05;
      this.glide(t);
      this.setState({ f: this.state.f + 1 });
      this.raf = requestAnimationFrame((n) => this.tick(n));
      return;
    }
    const m = this.model(),
      C = this.cfg,
      sc = m.sc,
      down = Math.min(1, sc / (C.H * 0.3)),
      idle = t - m.last > 2400,
      awake = this.has(HEADS[FRONT]) && t > (m.hold || 0) + 900,
      full = C.rows[1].h;
    if (idle && !m.idle) m.t0 = t;
    m.idle = idle;
    const s0 = Math.max(m.t0 || 0, (m.hold || 0) + 900),
      clamp = (v) => Math.max(-1, Math.min(1, v));
    const gx = !awake ? 0 : idle ? 0.85 * Math.sin((t - s0) / 1250) : clamp((m.mx / C.W - 0.5) * 2.2),
      gy = !awake || idle ? 0.12 * Math.sin((t - s0) / 610) + down * 0.95 : clamp(((m.my + sc) / C.H - 0.5) * 2);
    if (t > (m.hold || 0)) {
      m.vq = (m.vq - m.rise * 0.055) * 0.82;
      m.rise += m.vq;
    }
    const over = this.room(this.layout()[1]).map((h) => h < full),
      hit = Object.keys(m.boost).map(Number),
      push = hit.some((i) => over[i]);
    m.vl = (m.vl + (gx - m.lean) * 0.045) * 0.84;
    m.lean += m.vl;
    m.vr = (m.vr + (gx * C.tilt - m.roll) * 0.075) * 0.925;
    m.roll += m.vr;
    m.vy = (m.vy + ((push ? C.dip : 0) + gy * C.dip * 0.16 - m.hy) * 0.085) * 0.9;
    m.hy = Math.max(-C.dip * 0.7, m.hy + m.vy);
    m.look += (gy * 6.5 + (m.vy * 0.9 * 440) / full - m.look) * 0.3;
    if (t > (m.blink || 0)) {
      m.shut = true;
      if (t > m.blink + 130) {
        m.shut = false;
        m.blink = t + 1800 + Math.random() * 3200;
      }
    }
    this.glide(t);
    const at = this.layout(),
      room = this.room(at[1]);
    m.tall = m.tall.map((h, i) => {
      const want = Math.min(full + (m.boost[i] ? C.reach : 0), room[i]);
      m.vt[i] = (m.vt[i] + (want - h) * 0.16) * 0.78;
      let n = h + m.vt[i];
      if (n > room[i]) {
        n = room[i];
        m.vt[i] = Math.min(0, m.vt[i]);
      }
      return n;
    });
    C.rows.forEach((r, k) =>
      r.text.split("").forEach((c, i) => {
        const b = this.base(c),
          mid = at[k][i].x + at[k][i].w / 2,
          u = (mid / C.W - 0.5) * 2;
        const hot =
          idle || !k
            ? 0
            : Math.exp(-Math.pow((mid - m.mx) / C.near, 2)) *
              (m.my + sc > r.y - 30 && m.my + sc < r.y + r.h + 30 ? 1 : 0);
        const want = !b
          ? 0
          : k
            ? b + hot * 0.7 + (m.boost[i] ? 0.8 : 0) + C.squash * Math.max(0, 1 - m.tall[i] / full)
            : b * (1 + 0.7 * m.lean * u);
        m.v[k][i] = (m.v[k][i] + (want - m.w[k][i]) * 0.12) * 0.74;
        m.w[k][i] += m.v[k][i];
      }),
    );
    this.setState({ f: this.state.f + 1 });
    this.raf = requestAnimationFrame((n) => this.tick(n));
  }

  orb(j) {
    const m = this.model(),
      b = this.cfg.balls[j],
      t = (m.now || 0) / 1000,
      k = m.ky ? m.ky[j] : 0,
      on = this.hot(j),
      calm = this.mq && this.mq.matches;
    const g = 1 + 0.13 * (calm ? (on ? 1 : 0) : m.gr ? m.gr[j] : 0),
      yaw = calm || !m.yaw ? 0 : m.yaw[j] + Math.sin(t * 0.55 + j * 1.7) * 0.3 + this.out() * this.side(b) * 0.9;
    return {
      x:
        b.x +
        this.out() * this.side(b) * b.z * this.cfg.page.spread -
        m.lean * b.z * this.cfg.slide * 0.5 +
        Math.sin(t * 0.7 + j * 1.9) * b.z * this.cfg.float * 0.6,
      y: b.y - this.out() * b.z * this.cfg.page.spread * 0.55 + Math.sin(t * 0.9 + j * 2.3) * b.z * this.cfg.float + k,
      d: b.d * g,
      n: Math.max(0, Math.min(16, Math.round(8 + yaw * this.yawFree(b) * 8))),
    };
  }

  hot(j) {
    const h = this.state.hot;
    return h === j || (typeof h === "string" && h === this.cfg.balls[j].href);
  }

  /* where the pointer is, in the design's own coordinates, whatever the size of the window */
  at(e) {
    const { k, gx, gy } = this.props.fit;
    return [e.clientX / k - gx, e.clientY / k - gy];
  }

  /* the window changed size: everything that is placed by hand is placed again */
  refit() {
    this.mac().T = -1;
    this.mac().sig = "";
    if (this.fm) this.fm.dirty = true;
    this.way().redo = true;
    this.setState({ f: this.state.f + 1 });
  }

  aim(e) {
    const m = this.model();
    [m.px, m.py] = this.at(e);
    if (!m.near) {
      m.lx = m.px;
      m.ly = m.py;
    }
    m.cx = e.clientX;
    m.cy = e.clientY;
    m.near = true;
    this.feel(e.target);
  }

  feel(el) {
    const m = this.model(),
      hit0 = el && el.closest ? el.closest("a,button") : null,
      hit = hit0 && /r-see/.test(hit0.className) ? null : hit0;
    m.small = !!(hit && hit.classList.contains("lab"));
    m.on = !!hit;
    m.tile = !!(el && el.closest && el.closest(".tile"));
    m.key = !!(hit && hit.classList.contains("key"));
    m.cap = !!(hit && hit.classList.contains("cap"));
    const pic = el && el.closest ? el.closest(".pic") : null;
    m.pic = pic ? (pic.classList.contains("p1") ? 1 : 0) : -1;
    if (m.pic >= 0) m.pic0 = m.pic;
  }

  lens() {
    const m = this.model(),
      C = this.cfg;
    return {
      x: m.px,
      y: m.py,
      s:
        C.lens *
        (m.pic >= 0
          ? C.look
          : m.small
            ? C.tight
            : m.key
              ? m.cap
                ? 0.44
                : C.snug
              : m.on
                ? 1.22
                : m.tile
                  ? C.wide
                  : 1) *
        (m.held ? 0.9 : 1),
      b: m.on && !m.key && !(m.pic >= 0) ? C.blur * (m.small ? 0.7 : 1) : 0,
      o: m.near && !m.mac ? 1 : 0,
      w: m.on && !m.small && !(m.pic >= 0) ? (m.key ? 0.3 : 1) : 0,
      g: m.key ? 1.16 : m.tile ? C.close : C.mag,
    };
  }

  calm() {
    return !!(this.mq && this.mq.matches);
  }

  heat(h) {
    if (this.state.hot === h) return;
    const was = this.cfg.balls.map((b, j) => this.hot(j)),
      m = this.model();
    this.setState({ hot: h });
    if (h === -1 || (this.mq && this.mq.matches) || !m.kv) return;
    this.cfg.balls.forEach((b, j) => {
      if ((h !== j && h !== b.href) || was[j]) return;
      m.kv[j] -= this.cfg.float * 0.16 + 0.4;
      m.yv[j] += 0.11 * (m.lean > 0 ? -1 : 1);
    });
  }

  chord() {
    [0, 4, 7, 12].forEach((n, i) => this.timers.push(setTimeout(() => this.tone(n), i * 70)));
  }

  frost(p, r, h, pane) {
    const C = this.cfg,
      m = this.model(),
      G = C.pad2,
      X = p.x,
      Y = r.y,
      u = pane && pane.veil ? [pane.veil] : [];
    const fx = C.cx + m.lean * C.slide - X,
      fy = C.foot - 380 * C.scale + m.rise * C.drop - Y;
    u.push(
      `linear-gradient(112deg, rgba(255,255,255,0) 41%, rgba(255,255,255,.20) 47%, rgba(255,255,255,.05) 51%, rgba(255,255,255,.13) 53%, rgba(255,255,255,0) 60%) ${(-X + m.lean * C.W * 0.3).toFixed(1)}px ${-Y}px / ${C.W}px ${C.H}px no-repeat`,
    );
    if (pane) {
      const S = C.scale;
      u.push(
        `url(${C.gown}) ${(C.cx - 605 * S + m.lean * C.slide * 0.7 - X).toFixed(1)}px ${(C.foot - 440 * S + m.rise * C.drop + Math.max(0, m.hy) * 0.22 + (m.par || 0) - Y).toFixed(1)}px / ${(1224 * S).toFixed(1)}px ${(604 * S).toFixed(1)}px no-repeat`,
      );
    }
    C.balls.forEach((b, j) => {
      const o = this.orb(j),
        z = o.d * 1.25 + (b.pad || G) * 2,
        x = o.x - z / 2 - X,
        y = o.y - z / 2 - Y;
      if (x < p.w && x + z > 0 && y < h + 20 && y + z > 0)
        u.push(`url(${b.blur}) ${x.toFixed(1)}px ${y.toFixed(1)}px / ${z}px ${z}px no-repeat`);
    });
    if (pane) return u.concat("linear-gradient(140deg, #3b3f46 0%, #212429 44%, #2a2d33 100%)").join(", ");
    u.push(
      `radial-gradient(circle ${C.W > 600 ? 430 : 230}px at ${fx.toFixed(1)}px ${fy.toFixed(1)}px, rgba(214,224,242,.34), rgba(214,224,242,0))`,
    );
    u.push("linear-gradient(180deg, #666c75 0%, #989fa8 58%, #c2c9d0 100%)");
    return u.join(", ");
  }

  press(i) {
    this.setState({ g: i, lit: i });
    this.tone([0, 2, 4, 7, 9][i]);
    const m = this.model();
    m.since = Date.now();
    if (this.mq && this.mq.matches) return;
    m.boost[i] = 1;
    {
      const p = this.layout()[1][i],
        x = p.x + p.w / 2;
      if (m.kv)
        this.cfg.balls.forEach((b, j) => {
          m.kv[j] -= this.cfg.float * 0.7 * b.z * Math.exp(-Math.abs(b.x - x) / (this.cfg.W * 0.16));
        });
    }
    m.vr += (i < 2 ? 1 : i > 2 ? -1 : 0) * 1.6;
  }

  release(i) {
    const m = this.model();
    if (!m.boost[i] && this.state.lit !== i) return;
    this.timers.push(
      setTimeout(
        () => {
          delete m.boost[i];
          if (this.state.lit === i) this.setState({ lit: -1 });
        },
        Math.max(0, 200 - (Date.now() - m.since)),
      ),
    );
  }

  bob() {
    const m = this.model();
    [0, 7, 16].forEach((n) => this.tone(n));
    if (this.mq && this.mq.matches) return;
    m.vy -= this.cfg.dip * 0.34;
    m.vr += m.roll > 0 ? -2.6 : 2.6;
    m.shut = true;
    m.blink = performance.now() - 1;
  }

  tone(semi) {
    try {
      this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)();
      const ac = this.ac,
        t = ac.currentTime,
        f = 261.63 * Math.pow(2, semi / 12);
      if (ac.state === "suspended") ac.resume();
      [
        [1, 0.26, 1.9],
        [2, 0.11, 1.1],
        [3, 0.05, 0.7],
        [4.01, 0.025, 0.4],
      ].forEach(([m, g, d]) => {
        const o = ac.createOscillator(),
          a = ac.createGain();
        o.frequency.value = f * m;
        a.gain.setValueAtTime(0, t);
        a.gain.linearRampToValueAtTime(g, t + 0.006);
        a.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(a);
        a.connect(ac.destination);
        o.start(t);
        o.stop(t + d);
      });
    } catch (e) {}
  }

  hook = (el) => {
    const first = el && !this.el;
    this.el = el;
    if (first) {
      if (this.cfg.page.pose) el.__pose = (p) => this.posed(p);
    }
    const y = first ? this.cfg.page.stops[window.location.hash.slice(1)] : undefined;
    if (y !== undefined) {
      el.scrollTop = y + this.props.fit.up;
      this.setState({ f: this.state.f + 1 });
    }
  };

  go = (e) => {
    const a = e.target.closest ? e.target.closest("a") : null,
      id = a ? (a.getAttribute("href") || "").slice(1) : "",
      y = this.cfg.page.stops[id];
    if (!a) return;
    if (/^https?:/.test(a.getAttribute("href") || "")) return;
    e.preventDefault();
    if (y === undefined || !this.el) return;
    const to = Math.min(y, this.cfg.page.tall - this.cfg.H),
      from = this.top();
    if (this.calm()) {
      this.mac().lock = undefined;
      this.el.scrollTop = to + this.props.fit.up;
      return;
    }
    this.trip = { from, to, t0: performance.now(), ms: Math.min(1800, 500 + Math.abs(to - from) * 0.95) };
  };

  halt = () => {
    this.trip = null;
  };

  ride(t) {
    const T = this.trip;
    if (!T || !this.el) return;
    const u = Math.min(1, Math.max(0, (performance.now() - T.t0) / T.ms)),
      e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(2 - 2 * u, 3) / 2;
    this.el.scrollTop = T.from + (T.to - T.from) * e + this.props.fit.up;
    if (u >= 1) this.trip = null;
  }

  top() {
    return this.el ? this.el.scrollTop - this.props.fit.up : 0;
  }

  seg(p, a, b) {
    return Math.max(0, Math.min(1, (p - a) / (b - a)));
  }

  out() {
    const m = this.model();
    return this.calm() ? 0 : Math.max(0, Math.min(1, (m.sy || 0) / this.cfg.H));
  }

  side(b) {
    return Math.max(-1, Math.min(1, (b.x - this.cfg.cx) / (this.cfg.W * 0.32)));
  }

  far() {
    return this.top() > this.cfg.H + 60;
  }

  prog() {
    const C = this.cfg,
      P = C.page,
      m = this.model();
    return this.calm() ? 2 : (P.from * C.H - (P.about.y - (m.sy || 0))) / ((P.from - P.to) * C.H);
  }

  flow() {
    const m = this.model(),
      C = this.cfg,
      P = C.page,
      sc = this.top();
    if (sc !== m.sc && m.near && m.cx !== undefined) this.feel(document.elementFromPoint(m.cx, m.cy));
    m.sc = sc;
    m.sy = m.sy === undefined || Math.abs(sc - m.sy) < 0.1 ? sc : m.sy + (sc - m.sy) * 0.17;
    m.par = Math.min(C.H, m.sy) * P.lag;
    this.swing(sc);
    this.keysFlow(sc);
    if (!this.fm && sc + C.H > P.about.y - 500) this.reel();
    if (sc + C.H > P.stage.y - 60 && sc < P.road.y + 40) this.workFlow(sc);
    else if (sc >= P.road.y + 40 && this.mac().open >= 0) this.bail();
    if (!this.tp && sc + C.H > P.stage.y + 300) this.tape();
    if (sc + C.H > P.road.y - 80) this.roadFlow(sc);
    if (!this.tq && sc + C.H > P.piano.y - 2600) this.tape3();
    if (sc + C.H > P.piano.y - 80 || this.band2) this.pianoFlow(sc);
    if (!this.cq && sc + C.H > P.bloom.y - 2200) this.tape4();
    if (sc > P.bloom.y - 500 || (this.bw && (this.bw.on || this.bw.run))) this.bloomFlow(sc);
    if (sc + C.H < P.about.y - 60 || sc > P.sheet.y + 420) return;
    // the letters of About me: they swell as the light passes and lean open for the glass, like the big ones
    const p = this.prog(),
      run = this.seg(p, P.fill[0], P.fill[1]),
      W = P.about;
    m.aw = m.aw || W.text.split("").map((c) => this.base(c));
    m.va = m.va || m.aw.map(() => 0);
    const at = this.word(W, m.aw);
    m.aw = m.aw.map((w, i) => {
      const b = this.base(W.text[i]),
        mid = at[i].x + at[i].w / 2,
        u = (mid - W.x) / W.span,
        py = m.py + sc,
        hot =
          m.near && py > W.y - 40 && py < W.y + W.h + 40 ? Math.exp(-Math.pow((mid - m.px) / (C.near * 0.62), 2)) : 0;
      const pass = run > 0 && run < 1 ? 0.75 * Math.exp(-Math.pow((run * 1.35 - 0.12 - u) / 0.13, 2)) : 0;
      m.va[i] = (m.va[i] + ((b ? b + pass + hot * 0.7 : 0) - w) * 0.12) * 0.74;
      return w + m.va[i];
    });
    // each thing gives a small hop when the line that names it has been read out
    m.hop = m.hop || {};
    P.acts.forEach((a) => {
      if (p > a.hop && !m.hop[a.j]) {
        m.hop[a.j] = 1;
        if (m.kv && m.yv) {
          m.kv[a.j] -= C.float * 0.34 + 1;
          m.yv[a.j] += 0.05 * -a.side;
        }
      } else if (p < a.hop - 0.12) m.hop[a.j] = 0;
    });
  }

  glide(t) {
    const m = this.model(),
      C = this.cfg;
    {
      const L = this.lens(),
        e = (a, b, k) => (a === undefined || isNaN(a) ? b : a + (b - a) * k);
      if (L.o) {
        m.lx = e(m.lx, L.x, 0.34);
        m.ly = e(m.ly, L.y, 0.34);
      }
      m.ls = e(m.ls, L.s, 0.2);
      m.lb = e(m.lb, L.b, 0.16);
      m.lo = e(m.lo, L.o, 0.22);
      m.lw = e(m.lw, L.w, 0.16);
      m.lg = e(m.lg, L.g, 0.14);
    }
    m.now = t;
    m.ky = m.ky || C.balls.map(() => 0);
    m.kv = m.kv || C.balls.map(() => 0);
    m.yaw = m.yaw || C.balls.map(() => 0);
    m.yv = m.yv || C.balls.map(() => 0);
    m.gr = m.gr || C.balls.map(() => 0);
    m.yaw = m.yaw.map((y, j) => {
      m.yv[j] = (m.yv[j] + (m.lean * 0.62 - y) * 0.012) * 0.93;
      return y + m.yv[j];
    });
    m.gr = m.gr.map((y, j) => y + ((this.hot(j) ? 1 : 0) - y) * 0.16);
    m.ky = m.ky.map((y, j) => {
      m.kv[j] = (m.kv[j] - y * 0.03) * 0.95;
      return y + m.kv[j];
    });
  }

  /* Umoja+: hold SOS, then follow the screens it leads to */
  hold = (e) => {
    if (e.button) return;
    if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId);
    clearTimeout(this.sos);
    this.put({ hold: true });
    this.sos = setTimeout(() => this.help(), 1000);
  };

  drop = () => {
    if (!this.w().hold) return;
    clearTimeout(this.sos);
    this.put({ hold: false });
  };

  tapped = (e) => {
    if (e.detail === 0) {
      this.help();
      this.land(".again");
    }
  };

  land(q) {
    this.later(() => {
      const b = this.el && this.el.querySelector(".m-wins " + q);
      if (b) b.focus({ preventScroll: true });
    }, 60);
  }

  renderVals() {
    const C = this.cfg,
      P = C.page,
      m = this.model(),
      calm = this.calm(),
      sc = this.top(),
      t = (m.now || 0) / 1000;
    if (calm) {
      m.sc = sc;
      m.sy = sc;
      m.par = 0;
    }
    const hero = this.far() && this.hv ? this.hv : (this.hv = this.heroVals());
    const lt = this.lens(),
      lz =
        this.calm() || m.lx === undefined
          ? lt
          : { x: m.lx, y: m.ly, s: m.ls, b: m.lb, o: m.lo, w: m.lw, g: m.lg || C.mag };
    ["x", "y"].forEach((q) => {
      if (!(lz[q] > -9999)) lz[q] = 0;
    });
    const look = {
      lensAt: `translate(${(lz.x - lz.s / 2).toFixed(1)}px, ${(lz.y - lz.s / 2).toFixed(1)}px)`,
      lensSize: lz.s.toFixed(1) + "px",
      lensOn: lz.o.toFixed(2),
      lensBlur: `blur(${lz.b.toFixed(1)}px) brightness(${(1.06 + lz.w * 0.06).toFixed(2)}) saturate(1.15)`,
      seen: `translate(${(28 + lz.s / 2 - lz.x * lz.g).toFixed(1)}px, ${(28 + lz.s / 2 - (lz.y + sc) * lz.g).toFixed(1)}px) scale(${lz.g.toFixed(3)})`,
      lensFill: (0.02 + lz.w * 0.06).toFixed(3),
      dotAt: `translate(${((m.px || 0) - 3).toFixed(1)}px, ${((m.py || 0) - 3).toFixed(1)}px)`,
      dotOn: m.near && !m.mac && !m.small && !m.key && !(m.pic >= 0) ? 1 : 0,
      stage: m.near && !m.mac ? "stage glass" : "stage",
    };
    const k = calm ? 0.55 : ((m.sy || 0) - (P.rows.y - C.H)) / C.H,
      px = (n) => n.toFixed(1) + "px";
    const strip = {
      row0: `translate3d(${px(P.rows.x[0] + k * P.rows.move)}, 0, 0)`,
      row1: `translate3d(${px(P.rows.x[1] - k * P.rows.move)}, 0, 0)`,
      tools: `translate3d(${px(P.tools.x - k * P.tools.move)}, 0, 0)`,
    };
    if (!this.av || calm || (sc + C.H > P.about.y - 220 && sc < P.sheet.y + 420)) {
      const p = this.prog(),
        a = {},
        q3 = (v) => 1 - Math.pow(1 - v, 3),
        last = calm ? 1 : this.seg(((m.sy || 0) + C.H - P.pill.y) / C.H, 0.04, 0.2);
      a.about = this.spell(
        P.about,
        m.aw || P.about.text.split("").map((c) => this.base(c)),
        this.seg(p, P.fill[0], P.fill[1]),
        this.seg(p, -0.24, 0.04),
      );
      const w = calm ? 1 : this.seg((m.sy || 0) + C.H - P.sheet.y, 0, P.sheet.h);
      a.work = this.spell(
        P.work,
        P.work.text.split("").map((c) => this.base(c)),
        this.seg(w, 0.62, 1),
        this.seg(w, 0.2, 0.45),
      );
      a.sheet = `inset(0 ${px(P.sheet.inset * (1 - this.seg(w, 0, 0.6)))} 0 ${px(P.sheet.inset * (1 - this.seg(w, 0, 0.6)))} round ${P.sheet.round}px ${P.sheet.round}px 0 0)`;
      a.pillOn = last.toFixed(3);
      a.pillAt = `translate(0, ${px((1 - q3(last)) * 34)})`;
      a.acts = P.acts.map((A) => {
        const j = A.j,
          b = C.balls[j],
          q = q3(this.seg(p, A.a, A.b)),
          on = this.hot(j),
          g = 1 + 0.13 * (calm ? (on ? 1 : 0) : m.gr ? m.gr[j] : 0),
          z = A.d * g * 1.25,
          off = (A.side < 0 ? A.x : C.W - A.x) + A.d * 0.85;
        const x = A.x + A.side * (1 - q) * off - (calm ? 0 : m.lean * b.z * C.slide * 0.2),
          y =
            A.y +
            (calm
              ? 0
              : Math.sin(t * 0.9 + j * 2.3) * b.z * C.float +
                (m.ky ? m.ky[j] : 0) +
                (1 - Math.max(-0.4, Math.min(1.8, p))) * A.z * P.deep);
        const yaw = calm
            ? A.rest
            : A.rest + (m.yaw ? m.yaw[j] * 0.7 : 0) + Math.sin(t * 0.55 + j * 1.7) * 0.22 + A.side * (1 - q) * 1.1,
          n = Math.max(0, Math.min(16, Math.round(8 + yaw * this.yawFree(b) * 8)));
        return {
          href: b.href,
          name: b.name,
          glow: `radial-gradient(circle closest-side, ${b.glow}, transparent)`,
          warm: on ? 0.5 : 0,
          enter: () => this.heat(j),
          leave: () => this.heat(-1),
          down: () => {
            if (b.kind === "keys") this.chord();
          },
          size: px(z),
          img: this.view(b, n, z),
          at: `translate(${px(x - z / 2)}, ${px(y - z / 2)}) rotate(${(A.side * (1 - q) * 46).toFixed(1)}deg)`,
        };
      });
      Object.assign(a, this.mine(sc));
      this.av = a;
    }
    const name = (kind) => () => this.heat(C.balls.findIndex((b) => b.kind === kind));
    return Object.assign(
      {},
      hero,
      look,
      strip,
      this.av,
      this.works(sc),
      this.posters(),
      this.music(sc),
      this.garden(sc),
      {
        hook: this.hook,
        go: this.go,
        halt: this.halt,
        scrolled: () => {
          if (this.calm()) {
            this.flow();
            this.setState({ f: this.state.f + 1 });
          }
        },
        onCode: name("code"),
        onKeys: name("keys"),
        onCans: name("cans"),
        onPost: name("poster"),
      },
    );
  }

  heroVals() {
    const C = this.cfg,
      m = this.model(),
      S = C.scale,
      at = this.layout(),
      names = ["C", "D", "E", "G", "A"];
    const tint = this.state.g < 0 ? C.base : C.tints[this.state.g],
      edge = this.state.g < 0 ? 0.42 : 0.56,
      dim = (k) =>
        "rgb(" +
        [1, 3, 5].map((n) => Math.round(parseInt(tint.slice(n, n + 2), 16) * (edge + (1 - edge) * k))).join(", ") +
        ")";
    const box = (p, r, h) => ({
      left: p.x.toFixed(1) + "px",
      top: r.y + "px",
      w: p.w.toFixed(1) + "px",
      h: h.toFixed(1) + "px",
    });
    const pane = (c, p, r, h) => {
      const d = this.glyph(c, p.w, h, r.s);
      return { d, clip: `path("${d}")`, bg: this.frost(p, r, h) };
    };
    const still = C.rows[0].text
      .split("")
      .map((c, i) => Object.assign(box(at[0][i], C.rows[0], C.rows[0].h), pane(c, at[0][i], C.rows[0], C.rows[0].h)));
    const py = C.balls.findIndex((b) => b.kind === "poster"),
      po = this.orb(py),
      yy = at[1][4],
      ex = yy.x + (yy.w + C.rows[1].s) / 2 + 6;
    const panes = {
      ex: ex.toFixed(1) + "px",
      ew: Math.max(0, po.x + C.balls[py].d * 0.4 - ex).toFixed(1) + "px",
      onPoster: () => this.heat(py),
      onWork: () => this.heat("#work"),
      onMusic: () => this.heat("#music"),
      onPosters: () => this.heat("#posters"),
      out: () => this.heat(-1),
    };
    C.panes.forEach((b, j) => {
      panes["pane" + j] = this.frost(b, b, b.h, b);
    });
    const all = C.balls.map((b, j) => {
      const o = this.orb(j),
        z = o.d * 1.25,
        on = this.hot(j);
      return {
        ball: !b.sheet,
        href: b.href,
        name: b.name,
        glow: `radial-gradient(circle closest-side, ${b.glow || "#000"}, transparent)`,
        warm: on ? 0.5 : 0,
        enter: () => this.heat(j),
        leave: () => this.heat(-1),
        down: () => {
          if (b.kind === "keys") this.chord();
        },
        img: b.sheet
          ? this.view(b, o.n, z)
          : `url(${b.src}) 0 0 / 100% 100% no-repeat`,
        size: z + "px",
        at: `translate(${(o.x - z / 2).toFixed(1)}px, ${(o.y - z / 2).toFixed(1)}px)`,
      };
    });
    const keys = C.rows[1].text.split("").map((c, i) =>
      Object.assign(box(at[1][i], C.rows[1], m.tall[i]), pane(c, at[1][i], C.rows[1], m.tall[i]), {
        lit: this.state.lit === i ? 1 : 0,
        tint,
        label: "Letter " + c + ", plays " + names[i],
        down: (e) => {
          if (e.button) return;
          const b = e.currentTarget;
          if (b.hasPointerCapture && b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId);
          this.press(i);
        },
        enter: (e) => {
          if (e.buttons === 1) this.press(i);
        },
        up: () => this.release(i),
        click: (e) => {
          if (e.detail === 0) {
            this.press(i);
            this.release(i);
          } else if (this.ac && this.ac.state === "suspended") this.tone([0, 2, 4, 7, 9][i]);
        },
      }),
    );
    const col = Math.max(0, Math.min(19, Math.round(((m.lean * 13 + m.vr * 1.6 + 14.5) / 29) * 19))),
      want = m.shut ? SHUT : Math.max(0, Math.min(4, Math.round((m.look + 8) / 4))),
      row = [want, FRONT].find((i) => this.has(HEADS[i], 100));
    return Object.assign({}, panes, {
      rest: row === undefined ? 1 : 0,
      heads: HEADS.map((src, i) => ({ src, on: i === row ? 1 : 0 })).filter((h) => this.has(h.src)),
      still,
      keys,
      orbs: all.filter((o) => o.ball),
      things: all.filter((o) => !o.ball),
      tint,
      haze: `radial-gradient(circle closest-side, ${tint}80 0, ${tint}4d 24%, ${tint}1f 48%, ${tint}0a 72%, ${tint}00 100%)`,
      fall: `radial-gradient(circle closest-side, ${tint} 0, ${tint} 17%, ${dim(0.62)} 27%, ${dim(0.3)} 38%, ${dim(0.08)} 50%, ${dim(0)} 100%)`,
      disc: `radial-gradient(circle, #fff 0, #fff 46%, ${tint} 100%)`,
      halo: `0 0 50px ${tint}, 0 0 140px ${tint}b3`,
      follow: `translate(${(m.lean * C.slide * 0.85).toFixed(2)}px, ${(m.rise * C.drop + m.hy * 0.4 + (m.par || 0)).toFixed(2)}px)`,
      bob: () => this.bob(),
      cell: `translate(${(-(col % 5) * 590 * S).toFixed(2)}px, ${(-Math.floor(col / 5) * 765 * S).toFixed(2)}px)`,
      pose: `translate(${(m.lean * C.slide).toFixed(2)}px, ${(m.hy + m.rise * C.drop + (m.par || 0)).toFixed(2)}px) rotate(${m.roll.toFixed(3)}deg)`,
      bust: `translate(${(m.lean * C.slide * 0.7).toFixed(2)}px, ${(m.rise * C.drop + Math.max(0, m.hy) * 0.22 + (m.par || 0)).toFixed(2)}px)`,
      fade: !m.sc
        ? "none"
        : `linear-gradient(#000 ${(100 - 72 * Math.min(1, m.sc / (C.H * 0.16))).toFixed(1)}%, transparent 100%)`,
      move: (e) => {
        this.aim(e);
        if (this.calm()) {
          this.setState({ f: this.state.f + 1 });
          return;
        }
        [m.mx, m.my] = this.at(e);
        m.last = performance.now();
      },
      leave: () => {
        m.last = -1e9;
        m.near = false;
        m.held = false;
        if (this.calm()) this.setState({ f: this.state.f + 1 });
      },
      hold: (e) => {
        this.aim(e);
        m.held = true;
        m.mx = m.px;
        m.my = m.py;
        m.last = performance.now();
      },
      letgo: (e) => {
        m.held = false;
        if (e.pointerType !== "mouse") m.near = false;
      },
    });
  }
}
