import { Fragment } from "react";

export default function Hero({ v }) {
  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-125px",
          top: "250px",
          width: "640px",
          height: "640px",
          pointerEvents: "none",
          background:
            "radial-gradient(circle closest-side, rgba(148,160,186,.46) 0, rgba(148,160,186,.22) 34%, rgba(148,160,186,.05) 68%, rgba(148,160,186,0) 100%)",
          transform: v.follow,
        }}
      />
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".85" />
            <stop offset=".28" stopColor="#dfe7f5" stopOpacity=".38" />
            <stop offset=".62" stopColor="#dfe7f5" stopOpacity=".45" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
        </defs>
      </svg>
      {(v.orbs || []).map((o, index) => (
        <Fragment key={index}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: o.size,
              height: o.size,
              background: o.img,
              pointerEvents: "none",
              transform: o.at,
            }}
          />
        </Fragment>
      ))}
      {(v.things || []).map((o, index) => (
        <Fragment key={index}>
          <a
            href={o.href}
            aria-label={o.name}
            className="thing"
            draggable="false"
            onPointerEnter={o.enter}
            onPointerLeave={o.leave}
            onFocus={o.enter}
            onBlur={o.leave}
            onPointerDown={o.down}
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: o.size,
              height: o.size,
              borderRadius: "40%",
              transform: o.at,
            }}
          >
            <span
              style={{
                position: "absolute",
                inset: "-22%",
                background: o.glow,
                opacity: o.warm,
                transition: "opacity .3s ease-out",
                pointerEvents: "none",
              }}
            />
            <span style={{ position: "absolute", inset: "0", background: o.img, pointerEvents: "none" }} />
          </a>
        </Fragment>
      ))}
      {(v.still || []).map((k, index) => (
        <Fragment key={index}>
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: k.left,
              top: k.top,
              width: k.w,
              height: k.h,
              pointerEvents: "none",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "0",
                top: "0",
                width: "100%",
                height: "calc(100% + 20px)",
                clipPath: k.clip,
                background: k.bg,
                pointerEvents: "none",
              }}
            >
              <svg
                width="100%"
                height="100%"
                style={{ position: "absolute", inset: "0", display: "block", overflow: "visible" }}
              >
                <path d={k.d} fill="none" stroke="#fff" strokeOpacity=".10" strokeWidth="5" />
                <path d={k.d} fill="none" stroke="#05070c" strokeOpacity=".10" strokeWidth="2.4" />
                <path d={k.d} fill="none" stroke="url(#rim)" strokeWidth="1.6" />
              </svg>
            </span>
          </span>
        </Fragment>
      ))}
      {(v.keys || []).map((k, index) => (
        <Fragment key={index}>
          <button
            type="button"
            aria-label={k.label}
            onPointerDown={k.down}
            onPointerEnter={k.enter}
            onPointerUp={k.up}
            onPointerLeave={k.up}
            onPointerCancel={k.up}
            onClick={k.click}
            style={{
              position: "absolute",
              left: k.left,
              top: k.top,
              width: k.w,
              height: k.h,
              padding: "0",
              border: "0",
              background: "none",
              color: "inherit",
              cursor: "pointer",
              touchAction: "manipulation",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "0",
                top: "0",
                width: "100%",
                height: "calc(100% + 20px)",
                clipPath: k.clip,
                background: k.bg,
                pointerEvents: "none",
              }}
            >
              <svg
                width="100%"
                height="100%"
                style={{ position: "absolute", inset: "0", display: "block", overflow: "visible" }}
              >
                <path
                  d={k.d}
                  fill={k.tint}
                  fillOpacity=".8"
                  style={{ opacity: k.lit, transition: "opacity .45s ease-out" }}
                />
                <path d={k.d} fill="none" stroke="#fff" strokeOpacity=".10" strokeWidth="9" />
                <path d={k.d} fill="none" stroke="#05070c" strokeOpacity=".10" strokeWidth="4" />
                <path d={k.d} fill="none" stroke="url(#rim)" strokeWidth="2" />
              </svg>
            </span>
          </button>
        </Fragment>
      ))}
      <img
        src="/hero/gown-and-neck.webp"
        alt=""
        draggable="false"
        style={{
          position: "absolute",
          left: "-39.83px",
          top: "599.55px",
          width: "476.16px",
          height: "246.45px",
          pointerEvents: "none",
          WebkitMaskImage: v.fade,
          maskImage: v.fade,
          transform: v.bust,
        }}
        fetchPriority="high"
      />
      <div
        style={{
          position: "absolute",
          left: "41.55px",
          top: "387.97px",
          width: "274.35px",
          height: "355.73px",
          pointerEvents: "none",
          transformOrigin: "151.12px 344.10px",
          transform: v.pose,
        }}
      >
        <div
          role="img"
          aria-label="Benny as a cartoon character in tinted glasses, with short curly hair and a beard"
          style={{ position: "absolute", inset: "0", overflow: "hidden" }}
        >
          <img
            src="/hero/head-1.webp"
            alt=""
            decoding="sync"
            draggable="false"
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: "1371.75px",
              height: "1422.90px",
              maxWidth: "none",
              opacity: v.o0,
              transform: v.cell,
            }}
            fetchPriority="low"
          />
          <img
            src="/hero/head-2.webp"
            alt=""
            decoding="sync"
            draggable="false"
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: "1371.75px",
              height: "1422.90px",
              maxWidth: "none",
              opacity: v.o1,
              transform: v.cell,
            }}
            fetchPriority="low"
          />
          <img
            src="/hero/head-3.webp"
            alt=""
            decoding="sync"
            draggable="false"
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: "1371.75px",
              height: "1422.90px",
              maxWidth: "none",
              opacity: v.o2,
              transform: v.cell,
            }}
            fetchPriority="high"
          />
          <img
            src="/hero/head-4.webp"
            alt=""
            decoding="sync"
            draggable="false"
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: "1371.75px",
              height: "1422.90px",
              maxWidth: "none",
              opacity: v.o3,
              transform: v.cell,
            }}
            fetchPriority="low"
          />
          <img
            src="/hero/head-5.webp"
            alt=""
            decoding="sync"
            draggable="false"
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: "1371.75px",
              height: "1422.90px",
              maxWidth: "none",
              opacity: v.o4,
              transform: v.cell,
            }}
            fetchPriority="low"
          />
          <img
            src="/hero/head-6.webp"
            alt=""
            decoding="sync"
            draggable="false"
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: "1371.75px",
              height: "1422.90px",
              maxWidth: "none",
              opacity: v.o5,
              transform: v.cell,
            }}
            fetchPriority="low"
          />
        </div>
        <button
          type="button"
          aria-label="Bobble Benny’s head"
          onClick={v.bob}
          style={{
            position: "absolute",
            left: "27.90px",
            top: "79.05px",
            width: "199.95px",
            height: "251.10px",
            padding: "0",
            border: "0",
            borderRadius: "45%",
            background: "none",
            cursor: "pointer",
            pointerEvents: "auto",
            touchAction: "manipulation",
          }}
        />
      </div>
      <div style={{ position: "absolute", left: "0", top: "0", zIndex: "26" }} />
      <ul
        aria-label="Tools I use"
        style={{
          position: "absolute",
          left: "0",
          top: "884px",
          margin: "0",
          padding: "0",
          listStyle: "none",
          display: "flex",
          gap: "40px",
          whiteSpace: "nowrap",
          fontFamily: "Anybody, 'Arial Black', sans-serif",
          fontWeight: "750",
          fontSize: "21px",
          lineHeight: "1",
          color: "#c3c9d1",
          transform: v.tools,
        }}
      >
        <li>{"Flutter"}</li>
        <li>{"Kubernetes"}</li>
        <li>{"Oracle Cloud"}</li>
        <li>{"Ableton Live"}</li>
        <li>{"Illustrator"}</li>
        <li>{"Git"}</li>
      </ul>
      <ul
        aria-label="Some of what I have made"
        style={{
          position: "absolute",
          left: "0",
          top: "940px",
          margin: "0",
          padding: "0",
          listStyle: "none",
          display: "flex",
          gap: "10px",
          willChange: "transform",
          transform: v.row0,
        }}
      >
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/a-fresh-start-sermon-series-poster.webp"
            alt="A Fresh Start, sermon series poster"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/seatly-3d-seat-booking.webp"
            alt="Seatly, 3D seat booking"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/mission-momentum-africa-event-poster.webp"
            alt="Mission Momentum Africa, event poster"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/mixprep-app-icon.webp"
            alt="MixPrep, app icon"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/huru-night-of-worship-poster.webp"
            alt="HURU, night of worship poster"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/umoja-lifeline-health-app.webp"
            alt="Umoja+ Lifeline, health app"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
      </ul>
      <ul
        aria-label="More of what I have made"
        style={{
          position: "absolute",
          left: "0",
          top: "1129px",
          margin: "0",
          padding: "0",
          listStyle: "none",
          display: "flex",
          gap: "10px",
          willChange: "transform",
          transform: v.row1,
        }}
      >
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/karibu-april-church-poster.webp"
            alt="Karibu April, church poster"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/my-tv-radio-player.webp"
            alt="My TV, radio player"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/vacation-bible-school-poster.webp"
            alt="Vacation Bible School poster"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/seatly-ticket-screens.webp"
            alt="Seatly, ticket screens"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/2025-crossover-event-poster.webp"
            alt="2025 Crossover, event poster"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
        <li
          className="tile"
          style={{ flex: "none", width: "236px", height: "179px", borderRadius: "22px", overflow: "hidden" }}
        >
          <img
            src="/hero/tiles/shopokoa-marketplace-app.webp"
            alt="ShopOkoa, marketplace app"
            draggable="false"
            decoding="async"
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </li>
      </ul>
      {(v.acts || []).map((o, index) => (
        <Fragment key={index}>
          <a
            href={o.href}
            aria-label={o.name}
            className="thing"
            draggable="false"
            onPointerEnter={o.enter}
            onPointerLeave={o.leave}
            onFocus={o.enter}
            onBlur={o.leave}
            onPointerDown={o.down}
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: o.size,
              height: o.size,
              borderRadius: "40%",
              transform: o.at,
            }}
          >
            <span
              style={{
                position: "absolute",
                inset: "-22%",
                background: o.glow,
                opacity: o.warm,
                transition: "opacity .3s ease-out",
                pointerEvents: "none",
              }}
            />
            <span style={{ position: "absolute", inset: "0", background: o.img, pointerEvents: "none" }} />
          </a>
        </Fragment>
      ))}
      <h2
        id="about"
        style={{
          position: "absolute",
          left: "0",
          top: "1410px",
          width: "1px",
          height: "1px",
          margin: "0",
          overflow: "hidden",
          clipPath: "inset(50%)",
        }}
      >
        {"About me"}
      </h2>
      <div style={{ position: "absolute", left: "0", top: "0", zIndex: "1" }}>
        <div
          style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transform: v.hang }}
        >
          <button
            type="button"
            className="key badge"
            aria-label="My ID badge. Benny, software developer, Nairobi, Kenya. Press to turn it over: after hours I play piano, mix music and design posters."
            onPointerDown={v.grab}
            onPointerMove={v.tug}
            onPointerUp={v.letgo2}
            onPointerCancel={v.letgo2}
            onClick={v.turn}
            style={{
              position: "absolute",
              left: "-108.0px",
              top: "34px",
              width: "216px",
              height: "305px",
              borderRadius: "19.4px",
              touchAction: "pan-y",
              userSelect: "none",
              WebkitUserSelect: "none",
            }}
          >
            <span
              style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", transform: v.face }}
            >
              <span
                style={{
                  position: "absolute",
                  inset: "0",
                  borderRadius: "19.4px",
                  overflow: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  backfaceVisibility: "hidden",
                  textAlign: "left",
                  boxShadow: "0 34px 44px -20px rgba(0,0,0,.75)",
                  background: "linear-gradient(165deg, #fbfcfd 0%, #dde2e8 100%)",
                  color: "#101114",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "9.7px",
                    width: "47.7px",
                    height: "9.7px",
                    marginLeft: "-23.8px",
                    borderRadius: "5.2px",
                    background: "#22252a",
                    boxShadow: "inset 0 1.5px 2px rgba(0,0,0,.6)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "11.9px",
                    right: "11.9px",
                    top: "46.2px",
                    height: "157.9px",
                    borderRadius: "11.9px",
                    background: "linear-gradient(160deg, #4aa3ee, #1f62b8)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "11.9px",
                    right: "11.9px",
                    top: "25.3px",
                    height: "178.8px",
                    borderRadius: "0 0 11.9px 11.9px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src="/about/portrait.webp"
                    alt=""
                    draggable="false"
                    style={{
                      position: "absolute",
                      left: "-0.7px",
                      top: "3.7px",
                      width: "181.7px",
                      display: "block",
                    }}
                    loading="lazy"
                  />
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: "14.9px",
                    top: "214.5px",
                    fontFamily: "Anybody, sans-serif",
                    fontWeight: "850",
                    fontSize: "32.0px",
                    lineHeight: "1",
                    letterSpacing: "-.02em",
                  }}
                >
                  {"Benny"}
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: "14.9px",
                    top: "251.8px",
                    fontSize: "14.5px",
                    lineHeight: "16.4px",
                    fontWeight: "650",
                  }}
                >
                  {"Software developer"}
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: "14.9px",
                    top: "271.1px",
                    fontSize: "14.5px",
                    lineHeight: "16.4px",
                    fontWeight: "550",
                    color: "#454b55",
                  }}
                >
                  {"Nairobi, Kenya"}
                </span>
                <svg
                  width="41.7px"
                  height="41.7px"
                  viewBox="-1 -1 27 27"
                  shapeRendering="crispEdges"
                  style={{ position: "absolute", right: "8.9px", top: "248.8px" }}
                >
                  <path
                    d="M0 0h7v1h-7zM8 0h1v1h-1zM10 0h1v1h-1zM12 0h2v1h-2zM16 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h4v1h-4zM16 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h3v1h-3zM13 2h3v1h-3zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h3v1h-3zM12 3h2v1h-2zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h6v1h-6zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h2v1h-2zM14 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM10 7h1v1h-1zM12 7h1v1h-1zM15 7h1v1h-1zM0 8h4v1h-4zM6 8h1v1h-1zM8 8h1v1h-1zM10 8h2v1h-2zM14 8h1v1h-1zM16 8h2v1h-2zM20 8h3v1h-3zM24 8h1v1h-1zM1 9h2v1h-2zM4 9h1v1h-1zM7 9h2v1h-2zM10 9h1v1h-1zM12 9h1v1h-1zM16 9h1v1h-1zM19 9h1v1h-1zM23 9h1v1h-1zM0 10h12v1h-12zM13 10h2v1h-2zM17 10h3v1h-3zM1 11h1v1h-1zM3 11h3v1h-3zM7 11h1v1h-1zM9 11h5v1h-5zM15 11h1v1h-1zM17 11h1v1h-1zM21 11h2v1h-2zM0 12h1v1h-1zM2 12h1v1h-1zM5 12h3v1h-3zM9 12h6v1h-6zM17 12h2v1h-2zM20 12h1v1h-1zM22 12h3v1h-3zM2 13h2v1h-2zM5 13h1v1h-1zM9 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM18 13h3v1h-3zM24 13h1v1h-1zM1 14h3v1h-3zM5 14h2v1h-2zM10 14h1v1h-1zM13 14h2v1h-2zM16 14h2v1h-2zM20 14h1v1h-1zM22 14h2v1h-2zM0 15h1v1h-1zM3 15h2v1h-2zM9 15h3v1h-3zM14 15h1v1h-1zM18 15h3v1h-3zM24 15h1v1h-1zM0 16h4v1h-4zM5 16h3v1h-3zM9 16h2v1h-2zM13 16h1v1h-1zM16 16h9v1h-9zM8 17h1v1h-1zM11 17h2v1h-2zM16 17h1v1h-1zM20 17h1v1h-1zM22 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM9 18h2v1h-2zM13 18h2v1h-2zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM22 18h3v1h-3zM0 19h1v1h-1zM6 19h1v1h-1zM10 19h2v1h-2zM14 19h3v1h-3zM20 19h1v1h-1zM24 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM11 20h1v1h-1zM14 20h1v1h-1zM16 20h6v1h-6zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM8 21h4v1h-4zM13 21h1v1h-1zM17 21h2v1h-2zM20 21h5v1h-5zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM11 22h1v1h-1zM13 22h1v1h-1zM15 22h1v1h-1zM17 22h2v1h-2zM20 22h1v1h-1zM22 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h3v1h-3zM13 23h1v1h-1zM15 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM22 23h1v1h-1zM0 24h7v1h-7zM8 24h2v1h-2zM11 24h4v1h-4zM18 24h7v1h-7z"
                    fill="#101114"
                  />
                </svg>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    background: `linear-gradient(112deg, rgba(255,255,255,0) 40%, rgba(255,255,255,.55) 47%, rgba(255,255,255,.12) 51%, rgba(255,255,255,.34) 54%, rgba(255,255,255,0) 61%) ${v.gloss} / 300% 100% no-repeat`,
                  }}
                />
              </span>
              <span
                style={{
                  position: "absolute",
                  inset: "0",
                  borderRadius: "19.4px",
                  overflow: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  backfaceVisibility: "hidden",
                  textAlign: "left",
                  boxShadow: "0 34px 44px -20px rgba(0,0,0,.75)",
                  transform: "rotateY(180deg)",
                  background: "linear-gradient(165deg, #cf1734 0%, #9c0e27 100%)",
                  color: "#ffffff",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "9.7px",
                    width: "47.7px",
                    height: "9.7px",
                    marginLeft: "-23.8px",
                    borderRadius: "5.2px",
                    background: "#3d0410",
                    boxShadow: "inset 0 1.5px 2px rgba(0,0,0,.6)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "11.9px",
                    right: "11.9px",
                    top: "46.2px",
                    height: "157.9px",
                    borderRadius: "11.9px",
                    background: "linear-gradient(160deg, #f4f6f8, #b4bcc6)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "11.9px",
                    right: "11.9px",
                    top: "25.3px",
                    height: "178.8px",
                    borderRadius: "0 0 11.9px 11.9px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src="/about/badge-portrait.webp"
                    alt=""
                    draggable="false"
                    style={{
                      position: "absolute",
                      left: "-7.4px",
                      top: "3.0px",
                      width: "202.6px",
                      display: "block",
                    }}
                    loading="lazy"
                  />
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: "14.9px",
                    top: "216.0px",
                    fontFamily: "Anybody, sans-serif",
                    fontWeight: "850",
                    fontSize: "23.1px",
                    lineHeight: "1",
                    letterSpacing: "-.02em",
                  }}
                >
                  {"After hours"}
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: "14.9px",
                    right: "11.9px",
                    top: "247.3px",
                    fontSize: "14.5px",
                    lineHeight: "18.6px",
                    fontWeight: "600",
                    color: "#ffffff",
                  }}
                >
                  {"I play piano, mix music and design posters."}
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    background: `linear-gradient(112deg, rgba(255,255,255,0) 40%, rgba(255,255,255,.55) 47%, rgba(255,255,255,.12) 51%, rgba(255,255,255,.34) 54%, rgba(255,255,255,0) 61%) ${v.gloss} / 300% 100% no-repeat`,
                  }}
                />
              </span>
            </span>
          </button>
          <img
            src="/about/badge-clip.webp"
            alt=""
            draggable="false"
            style={{
              position: "absolute",
              left: "-18.0px",
              top: "-8px",
              width: "36px",
              height: "56px",
              display: "block",
              pointerEvents: "none",
            }}
            loading="lazy"
          />
        </div>
      </div>
      <div style={{ position: "absolute", left: "0", top: "0", zIndex: "26" }}>
        <a
          href="#contact"
          className="lab"
          style={{
            position: "absolute",
            left: "34px",
            top: "2822px",
            width: "322px",
            height: "56px",
            borderRadius: "28px",
            opacity: v.pillOn,
            transform: v.pillAt,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxSizing: "border-box",
            fontWeight: "600",
            textDecoration: "none",
            fontSize: "18px",
            color: "#f6f7f9",
          }}
        >
          {"Write to me"}
        </a>
      </div>
    </>
  );
}
