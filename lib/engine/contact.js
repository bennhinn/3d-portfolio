// Contact: the flower and the form.
import Music from "./music";
import { load } from "../load";
import { post } from "../post";

export default class Contact extends Music {
  /* ---------------- Contact: the flower ---------------- */
  bud() {
    return this.bw || (this.bw = { show: -1, want: -1, T: -1, run: false });
  }

  bed() {
    if (this.bd2 && this.bd2.sec.isConnected) return this.bd2;
    const r = this.el && this.el.querySelector(".bed");
    if (!r) return null;
    const g = (c) => r.querySelector(c),
      v = g(".b-loop");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.addEventListener("playing", () => {
      const Y = this.bud();
      if (Y.run) v.style.opacity = 1;
    });
    return (this.bd2 = {
      sec: r,
      stick: g(".b-stick"),
      cv: g(".b-film"),
      v,
      words: g(".b-words"),
      pane: g(".pane") || g(".card"),
    });
  }

  scene4(sc) {
    const R = this.cfg.page.bloom,
      p = sc - R.y;
    return this.calm() ? (p < 40 ? 0 : R.last) : R.last * this.seg(p, R.at[0], R.at[1]);
  }

  async tape4() {
    if (this.cq) return;
    const R = this.cfg.page.bloom,
      F = (this.cq = { raw: [], bmp: new Map(), wait: new Set(), low: null }),
      calm = this.calm(),
      get = load;
    const im = new Image();
    im.onload = () => {
      F.low = im;
      F.fresh = true;
      this.nudge4();
    };
    im.src = R.low;
    const film = async () => {
      for (const u of calm ? [R.packs[0], R.packs[R.packs.length - 1]] : R.packs) {
        try {
          const j = await get(u);
          Object.keys(j).forEach((k) => {
            F.raw[+k] = j[k];
          });
          F.fresh = true;
          this.nudge4();
        } catch (e) {}
      }
    };
    const loop = async () => {
      if (calm) return;
      const B = this.bed();
      if (B) {
        B.v.src = R.loop;
        B.v.load();
        F.loop = true;
        F.fresh = true;
      }
    };
    await Promise.all([film(), loop()]);
  }

  nudge4() {
    if (!this.calm() || this.nd4) return;
    this.nd4 = requestAnimationFrame(() => {
      this.nd4 = 0;
      if (this.el && this.top() > this.cfg.page.bloom.y - 80) this.bloomFlow(this.top());
    });
  }

  ready4(i, dir) {
    const F = this.cq,
      n = this.cfg.page.bloom.n,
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
            this.nudge4();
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

  bloomFlow(sc) {
    const Y = this.bud(),
      B = this.bed(),
      m = this.model(),
      R = this.cfg.page.bloom,
      calm = this.calm();
    if (!B) return;
    const F = this.cq,
      T = this.scene4(calm || m.sy === undefined ? sc : m.sy),
      want = Math.round(T),
      end = want === R.last;
    if (F) this.ready4(want, want >= Y.want ? 1 : -1);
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
    const b = F && F.bmp.get(show);
    let drew = false;
    if (F && (show !== Y.show || F.fresh || Y.soft) && (b || F.low) && show >= 0) {
      const X = B.cv.getContext("2d");
      if (b) X.drawImage(b, 0, 0, B.cv.width, B.cv.height);
      else {
        const [w, h, n] = R.cell;
        X.drawImage(F.low, (show % n) * w, Math.floor(show / n) * h, w, h, 0, 0, B.cv.width, B.cv.height);
      }
      Y.soft = !b;
      Y.show = show;
      drew = true;
    }
    if (F) F.fresh = false;
    /* it takes over the screen on the very picture the piano ends with */
    const on = sc >= R.y - 1 && Y.show >= 0,
      vis = on ? "visible" : "hidden";
    if (B.stick.style.visibility !== vis) B.stick.style.visibility = vis;
    /* at the end the flower keeps opening by itself */
    const run = on && end && !calm && F && !!F.loop && Math.round(this.scene4(sc)) === R.last;
    if (run !== Y.run) {
      Y.run = run;
      if (run) {
        try {
          B.v.currentTime = 0;
        } catch (e) {}
        const q = B.v.play();
        if (q && q.catch) q.catch(() => {});
      } else {
        B.v.style.opacity = 0;
        this.later(() => {
          if (!Y.run) B.v.pause();
        }, 340);
      }
    }
    if (T !== Y.T || Y.on !== on) {
      Y.T = T;
      Y.on = on;
      const z = !on ? 0 : calm ? (end ? 1 : 0) : this.seg(T, R.last - 8, R.last - 1);
      B.words.style.opacity = z.toFixed(2);
      B.words.style.transform = calm ? "none" : `translateY(${((1 - z) * 18).toFixed(1)}px)`;
      const v = z > 0.5 ? "visible" : "hidden";
      if (B.words.style.visibility !== v) B.words.style.visibility = v;
    }
    if (on && end && B.pane.matches(":hover")) m.mac = true;
    if (m.near && !m.mac && on) {
      const c = this.el.querySelector(".b-film2");
      if (c && (drew || Y.run || !c.__on)) {
        c.__on = true;
        const s = Y.run && B.v.readyState > 1 && +getComputedStyle(B.v).opacity > 0.9 ? B.v : B.cv;
        c.getContext("2d").drawImage(s, 0, 0, c.width, c.height);
      }
    }
  }

  spot4(q) {
    this.later(() => {
      const B = this.bed(),
        e = B && B.sec.querySelector(q);
      if (e) e.focus({ preventScroll: true });
    }, 480);
  }

  write4 = () => {
    this.put({ mail: 1 });
    this.spot4("input");
  };

  back4 = () => {
    this.put({ mail: 0 });
    this.spot4(".hi .go");
  };

  /* nothing typed is lost when a message fails: the form is only emptied once it has gone */
  send4 = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (this.w().busy) return;
    this.put({ busy: true, oops: "" });
    const oops = await post(Object.fromEntries(new FormData(form)));
    if (oops) {
      this.put({ busy: false, oops });
      return;
    }
    form.reset();
    this.put({ busy: false, mail: 2 });
    this.spot4(this.cfg.page.bloom.card ? ".hi .go" : ".thanks p");
  };

  again4 = () => {
    this.put({ mail: 0 });
    this.spot4("input");
  };

  garden(sc) {
    const R = this.cfg.page.bloom,
      w = this.w(),
      m = this.model(),
      k = R.card ? "cq" : "cn";
    return {
      cls4: k + (w.mail === 1 ? " open" : w.mail === 2 ? " sent" : ""),
      line4: w.mail === 2 ? "Thank you. Talk soon." : "Got something in mind?",
      write4: this.write4,
      back4: this.back4,
      send4: this.send4,
      again4: this.again4,
      busy4: !!w.busy,
      oops4: w.oops || "",
      send4say: w.busy ? "Sending…" : "Send",
      bed2: sc >= R.y - 1 && !m.mac,
      bedY: `translateY(${Math.max(R.y, Math.min(sc, R.y + R.h - this.cfg.H)).toFixed(1)}px)`,
    };
  }
}
