import { Component } from "react";
import Everything from "../lib/engine/contact";

/* two values are the same when drawing them again would change nothing */
function same(a, b) {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const names = Object.keys(a);
  return names.length === Object.keys(b).length && names.every((n) => same(a[n], b[n]));
}

/* One section. It remembers which values it used and draws again only when one of those has changed. */
class Part extends Component {
  used = new Set();

  shouldComponentUpdate({ v }) {
    for (const name of this.used) if (!same(this.drawn[name], v[name])) return true;
    return false;
  }

  render() {
    const { v, draw } = this.props;
    this.drawn = v;
    this.used.clear();
    return draw({
      v: new Proxy(v, {
        get: (all, name) => {
          this.used.add(name);
          return all[name];
        },
      }),
    });
  }
}

/* The page itself. lib/engine works out what everything should look like at this moment (`v`); the sections draw it. */
export default class Engine extends Everything {
  latest = {};
  handlers = {};

  /* every handler keeps one identity for as long as the page is open, and always runs its latest version */
  steady(v) {
    this.latest = v;
    const all = { ...v };
    for (const name in v)
      if (typeof v[name] === "function") all[name] = this.handlers[name] ||= (...a) => this.latest[name](...a);
    return all;
  }

  /* the first part is the glass cursor, which looks at a second copy of the page: only where there is a cursor */
  glass() {
    return (this.cursor ||= !!this.model().near && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }

  render() {
    const v = this.steady(this.renderVals());
    const { cfg, parts } = this.props;
    return (
      <div
        className={v.stage}
        onPointerMove={v.move}
        onPointerLeave={v.leave}
        onPointerDown={v.hold}
        onPointerUp={v.letgo}
        onPointerCancel={v.letgo}
      >
        <h1 className="unseen">Hi, I’m Benny</h1>
        <div
          ref={v.hook}
          onScroll={v.scrolled}
          onClick={v.go}
          onWheel={v.halt}
          onTouchStart={v.halt}
          onKeyDown={v.typed}
          className="scroll"
          tabIndex={0}
          role="region"
          aria-label="The page"
        >
          <div className="sheet" style={{ height: `calc(${cfg.page.tall}px + var(--more))` }}>
            <div className={this.open ? "page" : "page later"} style={{ width: cfg.W, height: cfg.page.tall }}>
              {parts.map((draw, i) => (i > 0 || this.glass() ? <Part key={i} v={v} draw={draw} /> : null))}
            </div>
          </div>
        </div>
      </div>
    );
  }
}
