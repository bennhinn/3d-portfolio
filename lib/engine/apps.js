// The small programs on the computer: MixPrep, seat booking, the TV and the rest.
import About from "./about";
import { load } from "../load";

export default class Apps extends About {
  w() {
    const m = this.model();
    return (
      m.jobs ||
      (m.jobs = {
        tidy: false,
        dark: false,
        play: 0,
        mute: {},
        seat: 0,
        print: 0,
        gone: this.cfg.page.bus.taken.slice(),
        said: "",
        night: null,
        st: "idle",
        focus: 0,
        cur: -1,
        tv: false,
        press: "",
        um: 1,
        hold: false,
        tab: 0,
        pg: "",
      })
    );
  }

  put(o) {
    Object.assign(this.w(), o);
    this.ws = null;
    this.setState({ f: this.state.f + 1 });
  }

  later(f, ms) {
    this.timers.push(setTimeout(f, ms));
  }

  /* MixPrep: the demo song's own tracks, one level for each group */
  tidy = (on) => () => {
    this.w().touched = true;
    this.put({ tidy: on });
  };

  light = () => this.put({ dark: !this.w().dark });

  async load() {
    if (this.song) return this.song;
    this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)();
    const buf = {};
    await Promise.all(
      this.cfg.page.song.map(async (u) => {
        const j = await load(u);
        await Promise.all(
          Object.keys(j).map(async (g) => {
            buf[g] = await this.ac.decodeAudioData(await j[g].arrayBuffer());
          }),
        );
      }),
    );
    return (this.song = buf);
  }

  play = async () => {
    if (this.w().play) {
      this.quiet();
      return;
    }
    this.put({ play: 1, tidy: true, touched: true });
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ac = this.ac || new AC();
      if (this.ac.state === "suspended") this.ac.resume();
      const buf = await this.load();
      if (this.w().play !== 1) return;
      const ac = this.ac,
        main = ac.createGain(),
        t = ac.currentTime + 0.06;
      main.gain.setValueAtTime(0.0001, t);
      main.gain.exponentialRampToValueAtTime(1, t + 0.05);
      main.connect(ac.destination);
      this.band = { main, t, g: {}, s: [] };
      Object.keys(buf).forEach((k) => {
        const s = ac.createBufferSource(),
          g = ac.createGain();
        s.buffer = buf[k];
        s.loop = true;
        s.loopStart = 0;
        s.loopEnd = 30;
        g.gain.value = this.w().mute[k] ? 0 : 1;
        s.connect(g);
        g.connect(main);
        s.start(t);
        this.band.g[k] = g;
        this.band.s.push(s);
      });
      this.put({ play: 2 });
      if (this.calm()) this.beat = setInterval(() => this.setState({ f: this.state.f + 1 }), 200);
    } catch (e) {
      this.put({ play: 0, lost: true });
    }
  };

  quiet() {
    const b = this.band,
      ac = this.ac;
    clearInterval(this.beat);
    if (b) {
      b.main.gain.cancelScheduledValues(ac.currentTime);
      b.main.gain.setTargetAtTime(0, ac.currentTime, 0.06);
      b.s.forEach((s) => s.stop(ac.currentTime + 0.4));
      this.band = null;
    }
    this.put({ play: 0 });
  }

  hush = (k) => () => {
    const w = this.w(),
      mute = Object.assign({}, w.mute, { [k]: !w.mute[k] });
    if (this.band && this.band.g[k]) this.band.g[k].gain.setTargetAtTime(mute[k] ? 0 : 1, this.ac.currentTime, 0.02);
    this.put({ mute, touched: true, tidy: true });
  };

  /* Seatly: a seat, and the ticket for it */
  sit = (n) => () => {
    const w = this.w();
    if (w.gone.includes(n) || w.seat === n) return;
    this.put({ seat: n, print: w.print + 1, said: "" });
  };

  other() {
    const w = this.w(),
      B = this.cfg.page.bus,
      free = B.seats.map((s) => s.n).filter((n) => n !== w.seat && !w.gone.includes(n));
    if (free.length < 12) return;
    const n = free[Math.floor(Math.random() * free.length)];
    this.put({ gone: w.gone.concat(n), said: n, fresh: n });
  }

  /* My TV: the remote works like the one in the app */
  hiss(on) {
    try {
      this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)();
      const ac = this.ac;
      if (ac.state === "suspended") ac.resume();
      if (this.air) {
        this.air.g.gain.setTargetAtTime(0, ac.currentTime, 0.05);
        this.air.s.stop(ac.currentTime + 0.4);
        this.air = null;
      }
      if (!on) return;
      const n = ac.sampleRate,
        b = ac.createBuffer(1, n, n),
        d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i / 900));
      const s = ac.createBufferSource(),
        f = ac.createBiquadFilter(),
        g = ac.createGain();
      s.buffer = b;
      s.loop = true;
      f.type = "bandpass";
      f.Q.value = 0.8;
      f.frequency.setValueAtTime(700, ac.currentTime);
      f.frequency.exponentialRampToValueAtTime(2600, ac.currentTime + 0.9);
      g.gain.value = 0.07;
      s.connect(f);
      f.connect(g);
      g.connect(ac.destination);
      s.start();
      this.air = { s, g };
    } catch (e) {}
  }

  tune(st, cur) {
    const w = this.w();
    clearTimeout(this.wait);
    if (st === "idle") {
      this.hiss(false);
      this.put({ st, cur: -1 });
      return;
    }
    this.hiss(true);
    this.put({ st: "waiting", cur, focus: cur });
    this.wait = setTimeout(() => {
      this.hiss(false);
      this.put({ st: "on" });
    }, 950);
  }

  tap = (k) => () => {
    const w = this.w(),
      N = this.cfg.page.tv.list.length;
    this.put({ press: k, tv: true });
    this.later(() => {
      if (this.w().press === k) this.put({ press: "" });
    }, 170);
    if (k === "up" || k === "down") this.put({ focus: (w.focus + (k === "up" ? N - 1 : 1)) % N });
    else if (k === "ok") {
      if (w.st !== "idle" && w.cur === w.focus) this.tune("idle");
      else this.tune("waiting", w.focus);
    } else this.tune("waiting", ((w.cur < 0 ? w.focus : w.cur) + (k === "left" ? N - 1 : 1)) % N);
  };

  arrows = (e) => {
    const k = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" }[e.key];
    if (k) {
      e.preventDefault();
      e.stopPropagation();
      this.tap(k)();
    }
  };

  sky = () => {
    this.put({ night: !this.late() });
  };

  late() {
    const w = this.w();
    if (w.night === null) {
      const h = new Date().getHours();
      w.night = h < 6 || h >= 18;
    }
    return w.night;
  }

  help() {
    clearTimeout(this.sos);
    this.put({ hold: false, um: 2 });
    [1900, 3800].forEach((ms, i) =>
      this.later(() => {
        if (this.w().um === i + 2) this.put({ um: i + 3 });
      }, ms),
    );
  }

  again = (e) => {
    this.put({ um: 1, hold: false });
    if (e && e.detail === 0) this.land(".sos");
  };

  works(sc) {
    const C = this.cfg,
      P = C.page,
      S = P.stage,
      M0 = this.mac(),
      w = this.w(),
      m = this.model(),
      calm = this.calm(),
      px = (n) => n.toFixed(1) + "px",
      o = {
        upper: sc < P.sheet.y + 60,
        hero2: sc < C.H + 60,
        mid2: sc > C.H * 0.4 && sc < P.sheet.y + 420,
        low: sc + C.H > S.y - 100 && !m.mac && sc < P.road.y + 60,
        road2: sc + C.H > P.road.y - 100 && !m.mac && sc < P.road.y + P.road.h,
        roadY: `translateY(${px(Math.max(P.road.y, Math.min(sc, P.road.y + P.road.h - C.H)))})`,
        stageY: `translateY(${px(Math.max(S.y, Math.min(sc, S.y + S.rest + S.fly + S.hold)))})`,
      };
    /* the time is only known in the browser, so it is filled in once the page is running */
    const d0 = new Date();
    o.clock = !this.mq ? "" : d0.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    o.day = !this.mq ? "" : d0.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
    o.pic = m.pic >= 0 ? 1 : 0;
    o.pic0 = m.pic0 === 1 ? 0 : 1;
    o.pic1 = m.pic0 === 1 ? 1 : 0;
    const q = calm ? 1 : this.come(1),
      e = 1 - Math.pow(1 - q, 3);
    o[P.bus.down ? "busy" : "bus"] = P.bus.down
      ? `translateY(${px((1 - e) * P.bus.far)})`
      : `translateX(${px((1 - e) * P.bus.far)})`;
    const f = calm ? 1 : this.come(3),
      fan = 1 - Math.pow(1 - f, 3),
      U = P.um;
    o.head = `translateX(${px(this.band ? ((Math.max(0, this.ac.currentTime - this.band.t) % 30) / 32) * P.mp.wave : 0)})`;
    if (!this.ws) {
      const s = {},
        M = P.mp,
        T = w.tidy;
      s.mp = w.dark ? "mp dark" : "mp";
      s.dk = w.dark ? 1 : 0;
      s.moon = `translateX(${w.dark ? 28 : 0}px)`;
      s.isdark = w.dark;
      s.light = this.light;
      s.lightSay = w.dark ? "Light look" : "Dark look";
      s.untidy = this.tidy(false);
      s.tidied = this.tidy(true);
      s.isRaw = !T;
      s.isTidy = T;
      s.tab = `translateX(${T ? 100 : 0}%)`;
      s.play = this.play;
      s.playSay =
        w.play === 2
          ? "Stop"
          : w.play === 1
            ? "Loading the stems"
            : w.lost
              ? "The sound can’t load here"
              : "Play the demo song";
      s.isPlay = w.play === 2;
      s.notPlay = w.play !== 2;
      s.headOn = w.play === 2 ? 1 : 0;
      s.rows = M.rows.map((R, i) => {
        const g = M.groups[R.g],
          off = w.mute[g.key];
        return {
          num: R.num,
          old: R.old,
          neu: R.neu,
          d: R.d,
          tag: R.tag,
          note: R.tag && T ? 1 : 0,
          at: `translateY(${(T ? R.to : i) * M.pitch}px)`,
          wait: `${i * 38}ms`,
          bg: T ? g.bg : w.dark ? "#5a5790" : "#dcd9ea",
          ink: T ? g.ink : w.dark ? "#cfcbec" : "#6b668c",
          was: T ? 0 : 1,
          now: T ? 1 : 0,
          up: T ? "translateY(-9px)" : "none",
          dn: T ? "none" : "translateY(9px)",
          dim: off ? 0.28 : 1,
        };
      });
      s.groups = M.groups.map((g) => ({
        name: g.name,
        sub: g.sub,
        top: g.first * M.pitch + "px",
        h: g.n * M.pitch - M.space + "px",
        bg: g.bg,
        ink: g.ink,
        on: T ? 1 : 0,
        fit: T ? "none" : "scale(.6)",
        wait: `${300 + g.first * 38}ms`,
        off: !!w.mute[g.key],
        dim: w.mute[g.key] ? 0.38 : 1,
        say: `Mute ${g.name}`,
        tap: this.hush(g.key),
      }));
      const free = P.bus.seats.length - w.gone.length - (w.seat ? 1 : 0);
      s.left = `${free} seats left`;
      s.said = w.said ? `Demo: someone else took seat ${w.said}` : w.seat ? `Seat ${w.seat} is yours` : "Pick a seat";
      s.seat = w.seat || "";
      s.got = !!w.seat;
      s.none = !w.seat;
      s.tick = w.print % 2 ? "tick a" : "tick b";
      s.seats = P.bus.seats.map((S) => {
        const gone = w.gone.includes(S.n),
          mine = w.seat === S.n;
        return {
          n: S.n,
          x: S.x + "px",
          y: S.y + "px",
          cls: `key seat${gone ? " gone" : mine ? " mine" : ""}${w.fresh === S.n ? " fresh" : ""}`,
          no: gone,
          mine,
          say: `Seat ${S.n}${gone ? ", taken" : ""}`,
          tap: this.sit(S.n),
        };
      });
      const V2 = P.tv,
        late = this.late(),
        on = w.st !== "idle",
        cs = V2.list[on ? w.cur : w.focus],
        top = Math.max(0, Math.min(V2.list.length - 6, w.focus - 2)),
        f0 = cs.f ? (cs.f - 87.5) / 20.5 : w.focus / V2.list.length;
      s.tv = `tv ${late ? "late" : "early"}${w.st === "on" ? " on" : w.st === "waiting" ? " waiting" : ""}`;
      s.room = late ? "room late" : "room early";
      s.isLate = late;
      s.lamp = late ? 1 : 0;
      s.sky = this.sky;
      s.sun = `translateX(${late ? 28 : 0}px)`;
      s.skySay = late ? "Evening" : "Morning";
      s.nm = cs.n;
      s.nmS = cs.s;
      s.what = cs.a;
      s.freq = cs.show;
      s.freqS = cs.fs;
      s.stat = w.st === "on" ? "On air now" : w.st === "waiting" ? "Connecting…" : "Press OK to play";
      s.knob = `rotate(${Math.round(f0 * 270 - 135)}deg)`;
      s.roll = `translateY(${-top * V2.row}px)`;
      s.bar = `translateY(${(w.focus - top) * V2.row}px)`;
      s.list = V2.list.map((L, i) => ({
        n: L.n,
        f: w.st === "on" && i === w.cur ? "On air" : L.f || "",
        cls: `st${on && i === w.cur ? " air" : ""}${i === w.focus ? " foc" : ""}`,
      }));
      s.go1 = on ? 0 : 1;
      s.go2 = on ? 1 : 0;
      s.awake = w.tv ? 0 : 1;
      s.wake = w.tv ? "scale(1, 1)" : "scale(1, .004)";
      ["up", "down", "left", "right", "ok"].forEach((k) => {
        s["t_" + k] = this.tap(k);
        s["p_" + k] = w.press === k ? 1 : 0;
      });
      s.pb = w.press === "left" ? 1 : 0;
      s.pm = w.press === "ok" ? 1 : 0;
      s.pn = w.press === "right" ? 1 : 0;
      s.arrows = this.arrows;
      s.sosOn = w.um === 1;
      s.sosOff = w.um !== 1;
      s.ring = w.hold ? 0 : 100;
      s.ringMs = w.hold ? "1000ms" : "220ms";
      s.squash = w.hold ? "scale(.94)" : "none";
      s.hold0 = this.hold;
      s.drop0 = this.drop;
      s.tapped = this.tapped;
      s.again = this.again;
      s.noMenu = (e) => e.preventDefault();
      s.umSay = [
        "",
        "Hold SOS for a second.",
        "It asks what happened.",
        "You check it before it goes.",
        "Then you can follow it.",
      ][w.um];
      const N = P.mac.titles;
      for (let i = 0; i < N.length; i++) {
        s["w" + i] = M0.open === i;
        s["app" + i] = this.app(i);
      }
      for (let j = 0; j < 8; j++) {
        s["t" + j + "_"] = this.tab(j);
        s["a" + j + "_"] = w.tab === j ? "true" : "false";
        s["v" + j + "_"] = w.tab === j ? "inherit" : "hidden";
      }
      P.mac.list.forEach((k) => {
        s["go_" + k] = this.page2(k);
        s["at_" + k] = w.pg === k ? "true" : "false";
      });
      s.anyWin = M0.open >= 0;
      s.macApp = M0.open >= 0 ? N[M0.open] : "Benny";
      s.shut = this.shut;
      s.goIn = this.goIn;
      s.over2 = this.over2;
      s.away2 = this.away2;
      s.rub = this.rub;
      s.rubDown = this.rubDown;
      s.rubMove = this.rubMove;
      s.typed = this.typed;
      s.enterCmd = this.enterCmd;
      s.lostX = !!w.lostX;
      s.lostR = !!w.lostR;
      s.okR = !w.lostR;
      s.foc = (e) => {
        const i = +e.currentTarget.getAttribute("data-i");
        M0.foc = e.currentTarget.matches(":focus-visible") ? i : -1;
      };
      s.blr = () => {
        M0.foc = -1;
      };
      P.mac.chips.forEach((c, i) => {
        s["chip" + i] = this.chip(c);
      });
      this.ws = s;
    }
    o.shots = U.shots.map((a, i) => {
      const d = i - w.um,
        k = Math.abs(d),
        g = Math.max(-1, Math.min(1.6, d)),
        h = Math.abs(g);
      return {
        src: a.src,
        alt: d === 0 ? a.alt : "",
        at: `translate(${px(g * U.step)}, ${px(h * h * U.dip)}) rotate(${(g * U.tilt).toFixed(1)}deg) scale(${(1 - h * U.less).toFixed(3)})`,
        in: `translate(${px(-g * U.step * (1 - fan) * 0.92)}, ${px((1 - fan) * k * 40)}) rotate(${(-g * U.tilt * (1 - fan)).toFixed(1)}deg)`,
        z: 10 - Math.round(k * 2),
        o: k > 1.5 ? 0 : 1,
        veil: k > 0.5 ? 0.34 : 0,
      };
    });
    return Object.assign(o, this.ws);
  }
}
