import { Fragment } from "react";

export default function Work({ v }) {
  return (
    <section
      id="work"
      aria-label="Work"
      className="den"
      style={{
        position: "absolute",
        left: "calc(var(--gx) * -1)",
        top: "calc(4079px - var(--gy))",
        width: "var(--vw)",
        height: "calc(3370px + 2 * var(--gy))",
      }}
    >
      <h2
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          margin: "0",
          overflow: "hidden",
          clipPath: "inset(50%)",
        }}
      >
        {"Work"}
      </h2>
      <div
        style={{
          position: "sticky",
          top: "0",
          height: "var(--vh)",
          overflow: "hidden",
          background: "#0c0c0d",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            background: "radial-gradient(800px 420px at 50% 52%, rgba(120,132,158,.34), rgba(120,132,158,0))",
          }}
        />
        <div className="box ui">
          <div className="wordz" style={{ position: "absolute", inset: "0", transformOrigin: "50% 46%" }}>
            {(v.work || []).map((k, index) => (
              <Fragment key={index}>
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: k.left,
                    top: "40px",
                    width: k.w,
                    height: "300px",
                    pointerEvents: "none",
                  }}
                >
                  <svg
                    width="100%"
                    height="100%"
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "block",
                      overflow: "visible",
                      opacity: k.line,
                    }}
                  >
                    <path d={k.d} fill="none" stroke="#8f97a1" strokeWidth="1.6" />
                  </svg>
                  <span
                    style={{
                      position: "absolute",
                      left: "0",
                      top: "0",
                      width: "100%",
                      height: "calc(100% + 20px)",
                      opacity: k.on,
                      clipPath: k.clip,
                      background:
                        "linear-gradient(112deg, rgba(255,255,255,0) 41%, rgba(255,255,255,.42) 47%, rgba(255,255,255,.10) 51%, rgba(255,255,255,.26) 53%, rgba(255,255,255,0) 60%) 0 0 / 420% 100% no-repeat, linear-gradient(180deg, #8d95a0 0%, #b9c0c9 55%, #e2e6ea 100%) 0 0 / 100% 100% no-repeat",
                      backgroundPosition: `${k.sheen}, 0 0`,
                    }}
                  >
                    <svg
                      width="100%"
                      height="100%"
                      style={{ position: "absolute", inset: "0", display: "block", overflow: "visible" }}
                    >
                      <path d={k.d} fill="none" stroke="url(#rim)" strokeWidth="2.4000000000000004" />
                    </svg>
                  </span>
                </span>
              </Fragment>
            ))}
          </div>
        </div>
        <div className="box">
          <div className="cover work">
            <img
              className="m-still"
              src="/films/work-desktop-first.webp"
              alt="My room: a desk with a computer, speakers, a small red piano, a radio, posters and a red neon code sign"
              draggable="false"
              style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" }}
              loading="lazy"
            />
            <canvas
              aria-hidden="true"
              className="fly"
              width="1600"
              height="900"
              style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" }}
            />
          </div>
        </div>
        <div className="box ui">
          <p className="m-hint" style={{ left: "64px", top: "738px", fontSize: "18px" }}>
            {"Scroll to go in, or press the computer"}
          </p>
        </div>
        <div className="box">
          <div className="cover work">
            <button
              type="button"
              aria-label="Go into the computer"
              onClick={v.goIn}
              className="key m-enter"
              style={{ left: "756px", top: "241px", width: "151px", height: "138px" }}
            />
          </div>
        </div>
        <div
          className="mac"
          onPointerMove={v.over2}
          onPointerLeave={v.away2}
          style={{
            position: "absolute",
            left: "0",
            top: "0",
            width: "var(--vw)",
            height: "var(--vh)",
            transformOrigin: "0 0",
            visibility: "hidden",
            overflow: "hidden",
            background: "#15181d",
            zIndex: "5",
          }}
        >
          <img
            src="/work/mac-wallpaper.webp"
            alt=""
            draggable="false"
            style={{
              position: "absolute",
              inset: "0",
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "cover",
            }}
            loading="lazy"
          />
          <div className="box ui">
            <div role="status" className="m-note" style={{ right: "14px", top: "46px", width: "340px" }}>
              <span
                style={{
                  flex: "none",
                  width: "42px",
                  height: "42px",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(160deg, #3c4048, #15161a)",
                  fontSize: "24px",
                }}
              >
                <span
                  style={{
                    fontFamily: "Anybody, sans-serif",
                    fontWeight: "900",
                    fontStretch: "135%",
                    fontSize: "1.16em",
                    lineHeight: "1",
                  }}
                >
                  {"B"}
                </span>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                <b style={{ fontSize: "15.5px", lineHeight: "20px", fontWeight: "700" }}>{"My projects"}</b>
                <span style={{ fontSize: "15px", lineHeight: "20px" }}>
                  {"Press one in the dock to go inside."}
                </span>
              </span>
            </div>
            <div
              className="m-wins"
              onWheel={v.rub}
              onTouchStart={v.rubDown}
              onTouchMove={v.rubMove}
              style={{
                position: "absolute",
                left: "12px",
                top: "46px",
                width: "1416px",
                height: "752px",
                zIndex: "4",
                visibility: "hidden",
              }}
            >
              {v.anyWin && (
                <>
                  <section
                    role="dialog"
                    aria-label={v.macApp}
                    className="m-win"
                    style={{ position: "absolute", inset: "0", borderRadius: "13px", overflow: "hidden" }}
                  >
                    <div className="m-title" style={{ height: "42px" }}>
                      <button
                        type="button"
                        aria-label="Close and go back to the desktop"
                        onClick={v.shut}
                        className="m-close"
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          height: "42px",
                          padding: "0 16px",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <i
                          style={{
                            width: "13px",
                            height: "13px",
                            borderRadius: "50%",
                            background: "#ff5f57",
                            boxShadow: "inset 0 0 0 .5px rgba(0,0,0,.28)",
                          }}
                        />
                        <i
                          style={{
                            width: "13px",
                            height: "13px",
                            borderRadius: "50%",
                            background: "#febc2e",
                            boxShadow: "inset 0 0 0 .5px rgba(0,0,0,.28)",
                          }}
                        />
                        <i
                          style={{
                            width: "13px",
                            height: "13px",
                            borderRadius: "50%",
                            background: "#28c840",
                            boxShadow: "inset 0 0 0 .5px rgba(0,0,0,.28)",
                          }}
                        />
                      </button>
                      {v.w0 && (
                        <>
                          <b style={{ fontWeight: "650" }}>{v.macApp}</b>
                        </>
                      )}
                      {v.w1 && (
                        <>
                          <div role="group" aria-label="Parts of this project" className="m-tabs">
                            <button type="button" onClick={v.t0_} aria-pressed={v.a0_} className="m-tab">
                              {"Pick a seat"}
                            </button>
                            <button type="button" onClick={v.t1_} aria-pressed={v.a1_} className="m-tab">
                              {"All 9 screens"}
                            </button>
                          </div>
                        </>
                      )}
                      {v.w2 && (
                        <>
                          <b style={{ fontWeight: "650" }}>{v.macApp}</b>
                        </>
                      )}
                      {v.w3 && (
                        <>
                          <div role="group" aria-label="Parts of this project" className="m-tabs">
                            <button type="button" onClick={v.t0_} aria-pressed={v.a0_} className="m-tab">
                              {"Ask for help"}
                            </button>
                            <button type="button" onClick={v.t1_} aria-pressed={v.a1_} className="m-tab">
                              {"Use the app"}
                            </button>
                            <button type="button" onClick={v.t2_} aria-pressed={v.a2_} className="m-tab">
                              {"All 13 screens"}
                            </button>
                          </div>
                        </>
                      )}
                      {v.w4 && (
                        <>
                          <b style={{ fontWeight: "650" }}>{v.macApp}</b>
                        </>
                      )}
                      {v.w5 && (
                        <>
                          <div role="group" aria-label="Parts of this project" className="m-tabs">
                            <button type="button" onClick={v.t0_} aria-pressed={v.a0_} className="m-tab">
                              {"Use the app"}
                            </button>
                            <button type="button" onClick={v.t1_} aria-pressed={v.a1_} className="m-tab">
                              {"All 17 screens"}
                            </button>
                          </div>
                        </>
                      )}
                      {v.w6 && (
                        <>
                          <div role="group" aria-label="See it as" className="m-tabs">
                            <button type="button" onClick={v.t0_} aria-pressed={v.a0_} className="m-tab">
                              {"Visitor"}
                            </button>
                            <button type="button" onClick={v.t1_} aria-pressed={v.a1_} className="m-tab">
                              {"Parent"}
                            </button>
                            <button type="button" onClick={v.t2_} aria-pressed={v.a2_} className="m-tab">
                              {"Reception"}
                            </button>
                            <button type="button" onClick={v.t3_} aria-pressed={v.a3_} className="m-tab">
                              {"Doctor"}
                            </button>
                            <button type="button" onClick={v.t4_} aria-pressed={v.a4_} className="m-tab">
                              {"Laboratory"}
                            </button>
                            <button type="button" onClick={v.t5_} aria-pressed={v.a5_} className="m-tab">
                              {"Pharmacy"}
                            </button>
                            <button type="button" onClick={v.t6_} aria-pressed={v.a6_} className="m-tab">
                              {"Admin"}
                            </button>
                            <button type="button" onClick={v.t7_} aria-pressed={v.a7_} className="m-tab">
                              {"Supplier"}
                            </button>
                          </div>
                        </>
                      )}
                      {v.w7 && (
                        <>
                          <b style={{ fontWeight: "650" }}>{v.macApp}</b>
                        </>
                      )}
                      {v.w8 && (
                        <>
                          <b style={{ fontWeight: "650" }}>{v.macApp}</b>
                        </>
                      )}
                      {v.w9 && (
                        <>
                          <b style={{ fontWeight: "650" }}>{v.macApp}</b>
                        </>
                      )}
                      {v.w10 && (
                        <>
                          <div role="group" aria-label="Parts of this project" className="m-tabs">
                            <button type="button" onClick={v.t0_} aria-pressed={v.a0_} className="m-tab">
                              {"Use the app"}
                            </button>
                            <button type="button" onClick={v.t1_} aria-pressed={v.a1_} className="m-tab">
                              {"The design"}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                    <div style={{ position: "relative", height: "710px", overflow: "hidden" }}>
                      {v.w0 && (
                        <>
                          <div
                            className="card"
                            style={{
                              width: "1312px",
                              height: "660px",
                              transform: "scale(1.07927)",
                              transformOrigin: "0 0",
                              boxShadow: "none",
                              willChange: "auto",
                            }}
                          >
                            <div
                              className={v.mp}
                              style={{
                                position: "absolute",
                                inset: "0",
                                color: "var(--t)",
                                fontFamily: "Nunito, 'Instrument Sans', Arial, sans-serif",
                              }}
                            >
                              <img
                                src="/work/preload-1.webp"
                                alt=""
                                draggable="false"
                                style={{
                                  position: "absolute",
                                  inset: "0",
                                  width: "100%",
                                  height: "100%",
                                  display: "block",
                                }}
                                loading="lazy"
                              />
                              <div
                                style={{
                                  position: "absolute",
                                  inset: "0",
                                  opacity: v.dk,
                                  transition: "opacity .45s",
                                }}
                              >
                                <img
                                  src="/work/umoja-wallpaper.webp"
                                  alt=""
                                  draggable="false"
                                  style={{
                                    position: "absolute",
                                    inset: "0",
                                    width: "100%",
                                    height: "100%",
                                    display: "block",
                                  }}
                                  loading="lazy"
                                />
                              </div>
                              <div
                                style={{
                                  position: "absolute",
                                  left: "68px",
                                  top: "66px",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "18px",
                                }}
                              >
                                <img
                                  src="/work/mixprep-icon.webp"
                                  alt=""
                                  width="66"
                                  height="66"
                                  style={{ display: "block" }}
                                  loading="lazy"
                                />
                                <h3
                                  style={{
                                    margin: "0",
                                    fontSize: "46px",
                                    lineHeight: "1",
                                    fontWeight: "900",
                                    letterSpacing: "-.025em",
                                  }}
                                >
                                  {"MixPrep"}
                                </h3>
                              </div>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "68px",
                                  top: "160px",
                                  width: "356px",
                                  margin: "0",
                                  fontSize: "19px",
                                  lineHeight: "28px",
                                  fontWeight: "700",
                                }}
                              >
                                {
                                  "A Windows app that gets a song ready to mix. Drop in a folder of recordings: it names them, sorts them into groups and marks what needs a look. Your own files are never changed."
                                }
                              </p>
                              <div style={{ position: "absolute", left: "68px", top: "354px" }}>
                                <div
                                  role="group"
                                  aria-label="The file names"
                                  style={{
                                    position: "relative",
                                    display: "flex",
                                    width: "360px",
                                    height: "52px",
                                    borderRadius: "26.0px",
                                    background: "rgba(70,66,150,.16)",
                                    boxShadow: "inset 0 3px 7px var(--lift), 0 1px 1px var(--shine)",
                                  }}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      position: "absolute",
                                      left: "4px",
                                      top: "4px",
                                      width: "calc(50% - 4px)",
                                      height: "44px",
                                      borderRadius: "22.0px",
                                      background: "var(--key)",
                                      boxShadow: "0 4px 9px -2px var(--lift)",
                                      transform: v.tab,
                                      transition: "transform .35s cubic-bezier(.4,1.2,.5,1)",
                                    }}
                                  />
                                  <button
                                    type="button"
                                    aria-pressed={v.isRaw}
                                    onClick={v.untidy}
                                    className="key"
                                    style={{
                                      position: "relative",
                                      flex: "1",
                                      fontSize: "16px",
                                      fontWeight: "800",
                                      borderRadius: "26.0px",
                                    }}
                                  >
                                    {"As they arrive"}
                                  </button>
                                  <button
                                    type="button"
                                    aria-pressed={v.isTidy}
                                    onClick={v.tidied}
                                    className="key"
                                    style={{
                                      position: "relative",
                                      flex: "1",
                                      fontSize: "16px",
                                      fontWeight: "800",
                                      borderRadius: "26.0px",
                                    }}
                                  >
                                    {"Tidied"}
                                  </button>
                                </div>
                              </div>
                              <div style={{ position: "absolute", left: "68px", top: "424px" }}>
                                <button
                                  type="button"
                                  onClick={v.play}
                                  className="key"
                                  style={{ width: "360px", height: "60px", borderRadius: "30.0px" }}
                                >
                                  <span
                                    className="clay"
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      gap: "12px",
                                      height: "100%",
                                      borderRadius: "30.0px",
                                      background: "#ff8f73",
                                      color: "#4a1208",
                                      fontSize: "19px",
                                      fontWeight: "900",
                                    }}
                                  >
                                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
                                      {v.notPlay && (
                                        <>
                                          <path
                                            d="M4 2.6v12.8a1 1 0 0 0 1.5.86l10.6-6.4a1 1 0 0 0 0-1.72L5.5 1.74A1 1 0 0 0 4 2.6z"
                                            fill="currentColor"
                                          />
                                        </>
                                      )}
                                      {v.isPlay && (
                                        <>
                                          <rect
                                            x="2.5"
                                            y="2.5"
                                            width="13"
                                            height="13"
                                            rx="3"
                                            fill="currentColor"
                                          />
                                        </>
                                      )}
                                    </svg>
                                    <span>{v.playSay}</span>
                                  </span>
                                </button>
                              </div>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "68px",
                                  top: "498px",
                                  width: "360px",
                                  margin: "0",
                                  fontSize: "16px",
                                  lineHeight: "23px",
                                  fontWeight: "700",
                                  color: "var(--s)",
                                }}
                              >
                                {"Press a colour to mute that group."}
                              </p>
                              <div style={{ position: "absolute", left: "68px", top: "548px" }}>
                                <a
                                  href="https://github.com/bennhinn/mixprep"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="key more"
                                  style={{ fontSize: "17px", fontWeight: "800" }}
                                >
                                  {"Code, in C++"}
                                  <svg
                                    aria-hidden="true"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 16 16"
                                    style={{ display: "inline-block", marginLeft: "7px" }}
                                  >
                                    <path
                                      d="M5 11L11.5 4.5M6 4.5h5.5V10"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="1.8"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </a>
                              </div>
                              <div style={{ position: "absolute", left: "364px", top: "546px" }}>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={v.isdark}
                                  aria-label="Dark look"
                                  onClick={v.light}
                                  className="key flip "
                                >
                                  <span className="well">
                                    <span className="knob" style={{ transform: v.moon }} />
                                    <i>
                                      <svg
                                        aria-hidden="true"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        style={{ display: "block" }}
                                      >
                                        <circle cx="12" cy="12" r="4.6" fill="currentColor" />
                                        <path
                                          d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.35 5.35l1.85 1.85M16.8 16.8l1.85 1.85M5.35 18.65l1.85-1.85M16.8 7.2l1.85-1.85"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                          strokeLinecap="round"
                                        />
                                      </svg>
                                    </i>
                                    <i>
                                      <svg
                                        aria-hidden="true"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        style={{ display: "block" }}
                                      >
                                        <path
                                          d="M19.6 14.6A8 8 0 0 1 9.4 4.4a8 8 0 1 0 10.2 10.2z"
                                          fill="currentColor"
                                        />
                                      </svg>
                                    </i>
                                  </span>
                                </button>
                              </div>
                              <div
                                style={{
                                  position: "absolute",
                                  left: "510px",
                                  top: "56px",
                                  width: "744px",
                                  height: "550.8px",
                                }}
                              >
                                {(v.rows || []).map((q, index) => (
                                  <Fragment key={index}>
                                    <div
                                      style={{
                                        position: "absolute",
                                        left: "0",
                                        top: "0",
                                        width: "744px",
                                        height: "27px",
                                        pointerEvents: "none",
                                        opacity: q.dim,
                                        transform: q.at,
                                        transition: `transform .55s cubic-bezier(.4,1.3,.5,1) ${q.wait}, opacity .2s`,
                                      }}
                                    >
                                      <span
                                        style={{
                                          position: "absolute",
                                          left: "130px",
                                          top: "0",
                                          lineHeight: "27px",
                                          fontSize: "15.5px",
                                          fontWeight: "700",
                                          color: "var(--s)",
                                          opacity: q.now,
                                          transition: `opacity .3s ${q.wait}`,
                                        }}
                                      >
                                        {q.num}
                                      </span>
                                      <span
                                        style={{
                                          position: "absolute",
                                          left: "130px",
                                          top: "0px",
                                          lineHeight: "27px",
                                          fontSize: "15.5px",
                                          fontWeight: "700",
                                          whiteSpace: "nowrap",
                                          color: "var(--s)",
                                          opacity: q.was,
                                          transform: q.up,
                                          transition: `opacity .3s ${q.wait}, transform .4s cubic-bezier(.4,1.3,.5,1) ${q.wait}`,
                                        }}
                                      >
                                        {q.old}
                                      </span>
                                      <span
                                        style={{
                                          position: "absolute",
                                          left: "164px",
                                          top: "0px",
                                          lineHeight: "27px",
                                          fontSize: "15.5px",
                                          fontWeight: "700",
                                          whiteSpace: "nowrap",
                                          color: "var(--t)",
                                          opacity: q.now,
                                          transform: q.dn,
                                          transition: `opacity .3s ${q.wait}, transform .4s cubic-bezier(.4,1.3,.5,1) ${q.wait}`,
                                        }}
                                      >
                                        {q.neu}
                                      </span>
                                      <span
                                        className="bar3"
                                        style={{
                                          left: "320px",
                                          top: "0",
                                          width: "424px",
                                          height: "27px",
                                          borderRadius: "13.5px",
                                          background: q.bg,
                                          transition: `background .45s ${q.wait}`,
                                        }}
                                      >
                                        <svg
                                          width="100%"
                                          height="100%"
                                          viewBox="0 0 188 20"
                                          preserveAspectRatio="none"
                                          style={{ display: "block" }}
                                        >
                                          <path d={q.d} fill={q.ink} />
                                        </svg>
                                      </span>
                                      <span
                                        style={{
                                          position: "absolute",
                                          left: "738px",
                                          top: "13.5px",
                                          transform: "translate(-100%, -50%)",
                                          height: "21px",
                                          lineHeight: "21px",
                                          padding: "0 11px",
                                          borderRadius: "11px",
                                          background: "#fffefe",
                                          color: "#2a2547",
                                          fontSize: "13px",
                                          fontWeight: "700",
                                          whiteSpace: "nowrap",
                                          opacity: q.note,
                                          transition: "opacity .3s .8s",
                                        }}
                                      >
                                        {q.tag}
                                      </span>
                                    </div>
                                  </Fragment>
                                ))}
                                {(v.groups || []).map((g, index) => (
                                  <Fragment key={index}>
                                    <button
                                      type="button"
                                      aria-label={g.say}
                                      aria-pressed={g.off}
                                      onClick={g.tap}
                                      className="key tile"
                                      style={{
                                        position: "absolute",
                                        left: "0",
                                        top: g.top,
                                        width: "744px",
                                        height: g.h,
                                        borderRadius: "14px",
                                      }}
                                    >
                                      <span
                                        style={{
                                          position: "absolute",
                                          inset: "0",
                                          opacity: g.on,
                                          transition: `opacity .3s ${g.wait}`,
                                        }}
                                      >
                                        <span style={{ position: "absolute", inset: "0", opacity: g.dim }}>
                                          <span
                                            className="clay"
                                            style={{
                                              position: "absolute",
                                              left: "0",
                                              top: "0",
                                              width: "112px",
                                              height: "100%",
                                              borderRadius: "13.5px",
                                              display: "flex",
                                              alignItems: "center",
                                              justifyContent: "center",
                                              background: g.bg,
                                              color: g.ink,
                                              fontSize: "14.5px",
                                              fontWeight: "800",
                                              transform: g.fit,
                                              transition: `transform .5s cubic-bezier(.4,1.5,.5,1) ${g.wait}`,
                                            }}
                                          >
                                            {g.name}
                                          </span>
                                        </span>
                                      </span>
                                    </button>
                                  </Fragment>
                                ))}
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: "absolute",
                                    left: "319px",
                                    top: "-4px",
                                    width: "424px",
                                    height: "550.8px",
                                    pointerEvents: "none",
                                    opacity: v.headOn,
                                    transform: v.head,
                                  }}
                                >
                                  <span
                                    style={{
                                      position: "absolute",
                                      left: "0",
                                      top: "0",
                                      width: "4px",
                                      height: "100%",
                                      marginLeft: "-1px",
                                      borderRadius: "2px",
                                      background: "#fff",
                                      boxShadow: "0 0 0 1px rgba(5,3,18,.45)",
                                    }}
                                  />
                                </span>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      {v.w1 && (
                        <>
                          <div
                            className="card"
                            style={{
                              width: "1312px",
                              height: "660px",
                              transform: "scale(1.07927)",
                              transformOrigin: "0 0",
                              boxShadow: "none",
                              willChange: "auto",
                            }}
                          >
                            <div
                              style={{
                                position: "absolute",
                                inset: "0",
                                color: "#1d1836",
                                background:
                                  "radial-gradient(60% 70% at 96% 8%, #a9e8ea 0%, rgba(169,232,234,0) 70%), radial-gradient(50% 60% at 2% 98%, #ffc4e4 0%, rgba(255,196,228,0) 70%), linear-gradient(160deg, #e9e3ff, #f1ecff 50%, #dfe3fb)",
                              }}
                            >
                              <div
                                style={{
                                  position: "absolute",
                                  left: "56px",
                                  top: "46px",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "18px",
                                }}
                              >
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "62px",
                                    height: "62px",
                                    borderRadius: "19px",
                                    background: "linear-gradient(135deg, #9a7bff, #5a35d6)",
                                    boxShadow:
                                      "0 9px 18px -5px rgba(80,44,200,.6), inset 0 2px 2px rgba(255,255,255,.5)",
                                  }}
                                >
                                  <svg aria-hidden="true" width="35" height="35" viewBox="0 0 24 24">
                                    <rect x="3" y="4" width="18" height="14" rx="3.5" fill="#fff" />
                                    <rect x="5.6" y="6.6" width="12.8" height="5.4" rx="1.4" fill="#6b46d9" />
                                    <circle cx="8" cy="19" r="2" fill="#fff" />
                                    <circle cx="16" cy="19" r="2" fill="#fff" />
                                    <circle cx="7.6" cy="14.9" r="1.1" fill="#6b46d9" />
                                    <circle cx="16.4" cy="14.9" r="1.1" fill="#6b46d9" />
                                  </svg>
                                </span>
                                <h3
                                  style={{
                                    margin: "0",
                                    fontSize: "50px",
                                    lineHeight: "1",
                                    fontWeight: "700",
                                    letterSpacing: "-.045em",
                                  }}
                                >
                                  {"Seatly"}
                                </h3>
                              </div>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "56px",
                                  top: "132px",
                                  width: "500px",
                                  margin: "0",
                                  fontSize: "20px",
                                  lineHeight: "29px",
                                  fontWeight: "550",
                                }}
                              >
                                {
                                  "Book a seat on a bus, a matatu or a flight. When someone takes a seat, everyone else sees it go straight away."
                                }
                              </p>
                              <div style={{ position: "absolute", left: "56px", top: "222px" }}>
                                <a
                                  href="https://github.com/bennhinn/Seatly"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="key more"
                                  style={{ fontSize: "17px" }}
                                >
                                  {"Code, in Next.js and PostgreSQL"}
                                  <svg
                                    aria-hidden="true"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 16 16"
                                    style={{ display: "inline-block", marginLeft: "7px" }}
                                  >
                                    <path
                                      d="M5 11L11.5 4.5M6 4.5h5.5V10"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="1.8"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </a>
                              </div>
                              <p
                                role="status"
                                style={{
                                  position: "absolute",
                                  left: "56px",
                                  top: "274px",
                                  width: "540px",
                                  margin: "0",
                                  display: "flex",
                                  gap: "22px",
                                  fontSize: "17px",
                                  fontWeight: "700",
                                }}
                              >
                                <span>{v.said}</span>
                                <span style={{ fontWeight: "600", color: "#4a4266" }}>{v.left}</span>
                              </p>
                              <div
                                style={{
                                  position: "absolute",
                                  left: "652px",
                                  top: "58px",
                                  width: "600px",
                                  height: "236px",
                                  overflow: "hidden",
                                }}
                              >
                                {v.none && (
                                  <>
                                    <span
                                      style={{
                                        position: "absolute",
                                        left: "0",
                                        top: "18px",
                                        width: "596px",
                                        height: "192px",
                                        border: "2px dashed #8d7fc4",
                                        borderRadius: "26px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        textAlign: "center",
                                        fontSize: "20px",
                                        lineHeight: "28px",
                                        fontWeight: "600",
                                        color: "#4a4266",
                                      }}
                                    >
                                      {"Pick a seat on the bus"}
                                      <br />
                                      {"and your ticket prints here"}
                                    </span>
                                  </>
                                )}
                                {v.got && (
                                  <>
                                    <div
                                      className={v.tick}
                                      style={{
                                        position: "absolute",
                                        left: "0",
                                        top: "0",
                                        width: "600px",
                                        height: "222px",
                                      }}
                                    >
                                      <div
                                        style={{
                                          position: "absolute",
                                          left: "0",
                                          top: "0",
                                          width: "600px",
                                          height: "214px",
                                          borderRadius: "4px 4px 28px 28px",
                                          background: "#fff",
                                          boxShadow: "0 12px 16px -12px rgba(70,50,150,.6)",
                                        }}
                                      >
                                        <span
                                          style={{
                                            position: "absolute",
                                            left: "30px",
                                            top: "24px",
                                            fontSize: "15px",
                                            fontWeight: "700",
                                            color: "#5a35d6",
                                          }}
                                        >
                                          {"Seatly boarding pass"}
                                        </span>
                                        <div
                                          style={{
                                            position: "absolute",
                                            left: "30px",
                                            top: "54px",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "16px",
                                            fontSize: "33px",
                                            lineHeight: "1.1",
                                            fontWeight: "700",
                                            letterSpacing: "-.03em",
                                          }}
                                        >
                                          {"Nairobi "}
                                          <svg
                                            aria-hidden="true"
                                            width="34"
                                            height="14"
                                            viewBox="0 0 34 14"
                                            style={{ flex: "none" }}
                                          >
                                            <path
                                              d="M1 7h30M25.5 1.5L31.5 7l-6 5.5"
                                              fill="none"
                                              stroke="#6b46d9"
                                              strokeWidth="2.4"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                          </svg>
                                          {" Mombasa"}
                                        </div>
                                        <div
                                          style={{
                                            position: "absolute",
                                            left: "30px",
                                            top: "122px",
                                            width: "370px",
                                            display: "flex",
                                            justifyContent: "space-between",
                                          }}
                                        >
                                          <span
                                            style={{ display: "flex", flexDirection: "column", gap: "2px" }}
                                          >
                                            <span
                                              style={{
                                                fontSize: "13px",
                                                fontWeight: "600",
                                                color: "#5d5876",
                                              }}
                                            >
                                              {"Departs"}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: "23px",
                                                fontWeight: "700",
                                                lineHeight: "1.05",
                                                color: "#1d1836",
                                              }}
                                            >
                                              {"08:00"}
                                            </span>
                                          </span>
                                          <span
                                            style={{ display: "flex", flexDirection: "column", gap: "2px" }}
                                          >
                                            <span
                                              style={{
                                                fontSize: "13px",
                                                fontWeight: "600",
                                                color: "#5d5876",
                                              }}
                                            >
                                              {"Arrives"}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: "23px",
                                                fontWeight: "700",
                                                lineHeight: "1.05",
                                                color: "#1d1836",
                                              }}
                                            >
                                              {"15:15"}
                                            </span>
                                          </span>
                                          <span
                                            style={{ display: "flex", flexDirection: "column", gap: "2px" }}
                                          >
                                            <span
                                              style={{
                                                fontSize: "13px",
                                                fontWeight: "600",
                                                color: "#5d5876",
                                              }}
                                            >
                                              {"Coach"}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: "23px",
                                                fontWeight: "700",
                                                lineHeight: "1.05",
                                                color: "#1d1836",
                                              }}
                                            >
                                              {"CE-07"}
                                            </span>
                                          </span>
                                          <span
                                            style={{ display: "flex", flexDirection: "column", gap: "2px" }}
                                          >
                                            <span
                                              style={{
                                                fontSize: "13px",
                                                fontWeight: "600",
                                                color: "#5d5876",
                                              }}
                                            >
                                              {"Seat"}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: "48px",
                                                fontWeight: "700",
                                                lineHeight: "1.05",
                                                color: "#5a35d6",
                                              }}
                                            >
                                              {v.seat}
                                            </span>
                                          </span>
                                        </div>
                                        <span
                                          style={{
                                            position: "absolute",
                                            left: "438px",
                                            top: "18px",
                                            height: "178px",
                                            borderLeft: "2.5px dashed #b9b1d6",
                                          }}
                                        />
                                        <span style={{ position: "absolute", left: "464px", top: "26px" }}>
                                          <svg
                                            role="img"
                                            aria-label="Code that opens Seatly on GitHub"
                                            width="108"
                                            height="108"
                                            viewBox="0 0 29 29"
                                            shapeRendering="crispEdges"
                                            style={{ display: "block" }}
                                          >
                                            <path
                                              d="M0 0h7v1h-7zM8 0h2v1h-2zM11 0h1v1h-1zM13 0h3v1h-3zM17 0h4v1h-4zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h2v1h-2zM11 1h3v1h-3zM16 1h1v1h-1zM18 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM12 2h1v1h-1zM16 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM11 3h1v1h-1zM14 3h2v1h-2zM17 3h1v1h-1zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h4v1h-4zM14 4h1v1h-1zM16 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM15 5h2v1h-2zM19 5h2v1h-2zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h1v1h-1zM10 7h1v1h-1zM15 7h3v1h-3zM0 8h1v1h-1zM2 8h2v1h-2zM5 8h3v1h-3zM12 8h2v1h-2zM15 8h5v1h-5zM22 8h1v1h-1zM25 8h1v1h-1zM27 8h2v1h-2zM0 9h1v1h-1zM2 9h1v1h-1zM8 9h1v1h-1zM10 9h2v1h-2zM13 9h3v1h-3zM17 9h4v1h-4zM22 9h3v1h-3zM28 9h1v1h-1zM0 10h1v1h-1zM2 10h2v1h-2zM5 10h3v1h-3zM13 10h1v1h-1zM16 10h2v1h-2zM20 10h2v1h-2zM23 10h1v1h-1zM26 10h2v1h-2zM0 11h1v1h-1zM5 11h1v1h-1zM9 11h1v1h-1zM11 11h1v1h-1zM16 11h1v1h-1zM18 11h1v1h-1zM21 11h2v1h-2zM24 11h1v1h-1zM28 11h1v1h-1zM0 12h4v1h-4zM5 12h2v1h-2zM8 12h4v1h-4zM14 12h1v1h-1zM16 12h2v1h-2zM25 12h2v1h-2zM1 13h1v1h-1zM3 13h3v1h-3zM7 13h2v1h-2zM10 13h2v1h-2zM14 13h3v1h-3zM19 13h1v1h-1zM22 13h1v1h-1zM26 13h3v1h-3zM3 14h4v1h-4zM9 14h1v1h-1zM11 14h3v1h-3zM16 14h5v1h-5zM22 14h1v1h-1zM26 14h3v1h-3zM0 15h1v1h-1zM2 15h2v1h-2zM7 15h1v1h-1zM11 15h2v1h-2zM14 15h3v1h-3zM18 15h7v1h-7zM27 15h1v1h-1zM1 16h4v1h-4zM6 16h1v1h-1zM9 16h2v1h-2zM12 16h1v1h-1zM14 16h2v1h-2zM18 16h3v1h-3zM24 16h2v1h-2zM27 16h1v1h-1zM7 17h3v1h-3zM14 17h2v1h-2zM17 17h1v1h-1zM23 17h1v1h-1zM25 17h3v1h-3zM0 18h1v1h-1zM4 18h3v1h-3zM8 18h2v1h-2zM12 18h4v1h-4zM17 18h1v1h-1zM20 18h1v1h-1zM22 18h3v1h-3zM26 18h1v1h-1zM2 19h1v1h-1zM4 19h1v1h-1zM7 19h2v1h-2zM12 19h3v1h-3zM16 19h2v1h-2zM22 19h3v1h-3zM26 19h1v1h-1zM1 20h3v1h-3zM5 20h3v1h-3zM12 20h3v1h-3zM17 20h1v1h-1zM20 20h7v1h-7zM8 21h2v1h-2zM16 21h3v1h-3zM20 21h1v1h-1zM24 21h5v1h-5zM0 22h7v1h-7zM8 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM14 22h1v1h-1zM16 22h1v1h-1zM18 22h3v1h-3zM22 22h1v1h-1zM24 22h2v1h-2zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h2v1h-2zM11 23h4v1h-4zM16 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM11 24h2v1h-2zM15 24h1v1h-1zM20 24h5v1h-5zM26 24h2v1h-2zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h4v1h-4zM13 25h1v1h-1zM15 25h5v1h-5zM21 25h1v1h-1zM23 25h3v1h-3zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h3v1h-3zM14 26h1v1h-1zM17 26h1v1h-1zM20 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM13 27h4v1h-4zM20 27h2v1h-2zM23 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h1v1h-1zM11 28h1v1h-1zM13 28h1v1h-1zM18 28h5v1h-5zM27 28h1v1h-1z"
                                              fill="#1d1836"
                                            />
                                          </svg>
                                        </span>
                                        <span
                                          style={{
                                            position: "absolute",
                                            left: "464px",
                                            top: "148px",
                                            width: "108px",
                                            textAlign: "center",
                                            fontSize: "14px",
                                            lineHeight: "19px",
                                            fontWeight: "600",
                                            color: "#4a4266",
                                          }}
                                        >
                                          {"Coast Express"}
                                          <br />
                                          <b style={{ fontSize: "17px", color: "#1d1836" }}>{"KES 1,800"}</b>
                                        </span>
                                      </div>
                                    </div>
                                  </>
                                )}
                              </div>
                              <span
                                aria-hidden="true"
                                style={{
                                  position: "absolute",
                                  left: "634px",
                                  top: "48px",
                                  width: "636px",
                                  height: "22px",
                                  borderRadius: "11px",
                                  background: "linear-gradient(#3b3168, #221a45)",
                                  boxShadow:
                                    "0 8px 14px -4px rgba(40,24,110,.5), inset 0 -6px 0 -1px #120c2b",
                                }}
                              />
                              <div
                                className="tile wide"
                                role="group"
                                aria-label="Seats on the bus"
                                style={{
                                  position: "absolute",
                                  left: "36px",
                                  top: "318px",
                                  width: "1240px",
                                  height: "308px",
                                  transform: v.bus,
                                }}
                              >
                                <span
                                  style={{
                                    position: "absolute",
                                    background: "#2a2538",
                                    borderRadius: "9px",
                                    boxShadow: "0 10px 16px -4px rgba(40,24,110,.5)",
                                    left: "150px",
                                    top: "-8px",
                                    width: "104px",
                                    height: "20px",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    background: "#2a2538",
                                    borderRadius: "9px",
                                    boxShadow: "0 10px 16px -4px rgba(40,24,110,.5)",
                                    left: "990px",
                                    top: "-8px",
                                    width: "104px",
                                    height: "20px",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    background: "#2a2538",
                                    borderRadius: "9px",
                                    boxShadow: "0 10px 16px -4px rgba(40,24,110,.5)",
                                    left: "150px",
                                    top: "296px",
                                    width: "104px",
                                    height: "20px",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    background: "#2a2538",
                                    borderRadius: "9px",
                                    boxShadow: "0 10px 16px -4px rgba(40,24,110,.5)",
                                    left: "990px",
                                    top: "296px",
                                    width: "104px",
                                    height: "20px",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    inset: "0",
                                    borderRadius: "42px 92px 92px 42px",
                                    background:
                                      "linear-gradient(180deg, #d9d2f3, #fff 24%, #fff 76%, #d2caf0)",
                                    boxShadow: "0 34px 46px -18px rgba(70,50,150,.55), inset 2px 0 3px #fff",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "58px",
                                    top: "9px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "198px",
                                    top: "9px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "338px",
                                    top: "9px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "478px",
                                    top: "9px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "618px",
                                    top: "9px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "758px",
                                    top: "9px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "898px",
                                    top: "9px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "58px",
                                    top: "290px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "198px",
                                    top: "290px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "338px",
                                    top: "290px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "478px",
                                    top: "290px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "618px",
                                    top: "290px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "758px",
                                    top: "290px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "898px",
                                    top: "290px",
                                    width: "122px",
                                    height: "9px",
                                    borderRadius: "5px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    right: "16px",
                                    top: "40px",
                                    bottom: "40px",
                                    width: "50px",
                                    borderRadius: "16px 58px 58px 16px",
                                    background:
                                      "linear-gradient(120deg, #2b2550 0%, #5b4f9c 48%, #2b2550 100%)",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "28px",
                                    right: "82px",
                                    top: "28px",
                                    bottom: "28px",
                                    borderRadius: "26px",
                                    background: "#e2ddf1",
                                    boxShadow: "inset 0 6px 18px rgba(70,54,140,.30), 0 1px 1px #fff",
                                  }}
                                />
                                <span
                                  style={{
                                    position: "absolute",
                                    left: "1018px",
                                    top: "200px",
                                    width: "64px",
                                    height: "54px",
                                    borderRadius: "14px",
                                    background: "linear-gradient(135deg, #8d84b4, #665c94)",
                                    boxShadow:
                                      "0 7px 12px -4px rgba(50,30,120,.5), inset 0 2px 2px rgba(255,255,255,.4)",
                                  }}
                                />
                                <svg
                                  aria-hidden="true"
                                  viewBox="0 0 46 46"
                                  style={{
                                    position: "absolute",
                                    left: "1100px",
                                    top: "204px",
                                    width: "46px",
                                    height: "46px",
                                  }}
                                >
                                  <circle
                                    cx="23"
                                    cy="23"
                                    r="19"
                                    fill="none"
                                    stroke="#4a3f7c"
                                    strokeWidth="5"
                                  />
                                  <path
                                    d="M23 23V41M23 23L6 17M23 23L40 17"
                                    stroke="#4a3f7c"
                                    strokeWidth="4"
                                  />
                                  <circle cx="23" cy="23" r="5" fill="#4a3f7c" />
                                </svg>
                                {(v.seats || []).map((s, index) => (
                                  <Fragment key={index}>
                                    <button
                                      type="button"
                                      aria-label={s.say}
                                      aria-pressed={s.mine}
                                      disabled={s.no}
                                      onClick={s.tap}
                                      className={s.cls}
                                      style={{
                                        left: s.x,
                                        top: s.y,
                                        width: "104px",
                                        height: "50px",
                                        fontSize: "17px",
                                      }}
                                    >
                                      {s.n}
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div
                            className="m-pane"
                            style={{
                              bottom: "0px",
                              background: "#efe9fb",
                              color: "#4b3a78",
                              visibility: v.v1_,
                            }}
                          >
                            <p className="m-wait">
                              {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                              {v.okR && <>{"Loading the screens"}</>}
                            </p>
                            <iframe className="m-frame" data-k="seatly_page" title="Seatly: all 9 screens" />
                          </div>
                        </>
                      )}
                      {v.w2 && (
                        <>
                          <div
                            className="card"
                            style={{
                              width: "1312px",
                              height: "660px",
                              transform: "scale(1.07927)",
                              transformOrigin: "0 0",
                              boxShadow: "none",
                              willChange: "auto",
                            }}
                          >
                            <div
                              className={v.room}
                              style={{
                                position: "absolute",
                                inset: "0",
                                color: "var(--ink)",
                                fontFamily: "Outfit, 'Instrument Sans', Arial, sans-serif",
                              }}
                            >
                              <span
                                style={{
                                  position: "absolute",
                                  inset: "0",
                                  background:
                                    "radial-gradient(70% 90% at 68% 40%, #ffffff 0%, rgba(255,255,255,0) 70%), linear-gradient(160deg, #cdd7ee, #e3e9f7 50%, #c3cde6)",
                                }}
                              />
                              <span
                                style={{
                                  position: "absolute",
                                  inset: "0",
                                  background:
                                    "radial-gradient(60% 80% at 68% 44%, #3d4a8c 0%, rgba(61,74,140,0) 72%), linear-gradient(160deg, #1d2350, #12153a 60%, #0d0f2b)",
                                  opacity: v.lamp,
                                  transition: "opacity .7s",
                                }}
                              />
                              <h3
                                style={{
                                  position: "absolute",
                                  left: "56px",
                                  top: "44px",
                                  margin: "0",
                                  fontSize: "56px",
                                  lineHeight: "1",
                                  fontWeight: "800",
                                  letterSpacing: "-.04em",
                                }}
                              >
                                {"My TV"}
                              </h3>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "56px",
                                  top: "116px",
                                  width: "306px",
                                  margin: "0",
                                  fontSize: "19px",
                                  lineHeight: "27px",
                                  fontWeight: "500",
                                }}
                              >
                                {
                                  "Kenyan radio, a clock and a photo frame for a Samsung TV. It turns dark at six in the evening, by the TV’s clock."
                                }
                              </p>
                              <div
                                role="group"
                                aria-label="TV remote"
                                onKeyDown={v.arrows}
                                style={{
                                  position: "absolute",
                                  left: "56px",
                                  top: "284px",
                                  width: "184px",
                                  height: "440px",
                                  borderRadius: "37px",
                                  background:
                                    "linear-gradient(100deg, #34373e 0%, #191b20 16%, #15171b 78%, #2c2f36 100%)",
                                  boxShadow:
                                    "0 26px 40px -16px rgba(4,6,24,.7), inset 0 1.5px 1px rgba(255,255,255,.28), inset 0 -3px 4px rgba(0,0,0,.5)",
                                }}
                              >
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: "absolute",
                                    left: "16.0px",
                                    top: "24px",
                                    width: "152px",
                                    height: "152px",
                                    borderRadius: "50%",
                                    background: "linear-gradient(145deg, #2f3239, #1b1d22)",
                                    boxShadow: "0 0 0 2px #0b0c0f, inset 0 2px 2px rgba(255,255,255,.2)",
                                  }}
                                />
                                <button
                                  type="button"
                                  aria-label="Up"
                                  onClick={v.t_up}
                                  className="key pad"
                                  style={{
                                    left: "43.4px",
                                    top: "24.0px",
                                    width: "97.3px",
                                    height: "46.0px",
                                    borderRadius: "23.0px",
                                  }}
                                >
                                  <span
                                    style={{
                                      position: "absolute",
                                      inset: "0",
                                      borderRadius: "inherit",
                                      background: "rgba(255,255,255,.16)",
                                      opacity: v.p_up,
                                    }}
                                  />
                                  <svg
                                    aria-hidden="true"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    style={{ transform: "rotate(0deg)" }}
                                  >
                                    <path
                                      d="M6 15l6-6 6 6"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2.6"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                                <button
                                  type="button"
                                  aria-label="Down"
                                  onClick={v.t_down}
                                  className="key pad"
                                  style={{
                                    left: "43.4px",
                                    top: "130.0px",
                                    width: "97.3px",
                                    height: "46.0px",
                                    borderRadius: "23.0px",
                                  }}
                                >
                                  <span
                                    style={{
                                      position: "absolute",
                                      inset: "0",
                                      borderRadius: "inherit",
                                      background: "rgba(255,255,255,.16)",
                                      opacity: v.p_down,
                                    }}
                                  />
                                  <svg
                                    aria-hidden="true"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    style={{ transform: "rotate(180deg)" }}
                                  >
                                    <path
                                      d="M6 15l6-6 6 6"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2.6"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                                <button
                                  type="button"
                                  aria-label="Station before"
                                  onClick={v.t_left}
                                  className="key pad"
                                  style={{
                                    left: "16.0px",
                                    top: "51.4px",
                                    width: "46.0px",
                                    height: "97.3px",
                                    borderRadius: "23.0px",
                                  }}
                                >
                                  <span
                                    style={{
                                      position: "absolute",
                                      inset: "0",
                                      borderRadius: "inherit",
                                      background: "rgba(255,255,255,.16)",
                                      opacity: v.p_left,
                                    }}
                                  />
                                  <svg
                                    aria-hidden="true"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    style={{ transform: "rotate(-90deg)" }}
                                  >
                                    <path
                                      d="M6 15l6-6 6 6"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2.6"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                                <button
                                  type="button"
                                  aria-label="Next station"
                                  onClick={v.t_right}
                                  className="key pad"
                                  style={{
                                    left: "122.0px",
                                    top: "51.4px",
                                    width: "46.0px",
                                    height: "97.3px",
                                    borderRadius: "23.0px",
                                  }}
                                >
                                  <span
                                    style={{
                                      position: "absolute",
                                      inset: "0",
                                      borderRadius: "inherit",
                                      background: "rgba(255,255,255,.16)",
                                      opacity: v.p_right,
                                    }}
                                  />
                                  <svg
                                    aria-hidden="true"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    style={{ transform: "rotate(90deg)" }}
                                  >
                                    <path
                                      d="M6 15l6-6 6 6"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2.6"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                                <button
                                  type="button"
                                  onClick={v.t_ok}
                                  className="key pad"
                                  style={{
                                    left: "62.0px",
                                    top: "70.0px",
                                    width: "60px",
                                    height: "60px",
                                    borderRadius: "50%",
                                  }}
                                >
                                  <span
                                    className="clay"
                                    style={{
                                      position: "absolute",
                                      inset: "2px",
                                      borderRadius: "50%",
                                      background: "#e9ecf3",
                                      "--lift": "rgba(0,0,0,.6)",
                                    }}
                                  />
                                  <span
                                    style={{
                                      position: "relative",
                                      color: "#14161a",
                                      fontSize: "17px",
                                      fontWeight: "800",
                                    }}
                                  >
                                    {"OK"}
                                  </span>
                                </button>
                              </div>
                              <ul
                                style={{
                                  position: "absolute",
                                  left: "264px",
                                  top: "306px",
                                  width: "130px",
                                  margin: "0",
                                  padding: "0",
                                  listStyle: "none",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "16px",
                                }}
                              >
                                <li
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    fontSize: "16px",
                                    lineHeight: "21px",
                                  }}
                                >
                                  <b style={{ fontWeight: "700" }}>{"Up, down"}</b>
                                  <span style={{ fontWeight: "500", color: "var(--soft)" }}>{"Choose"}</span>
                                </li>
                                <li
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    fontSize: "16px",
                                    lineHeight: "21px",
                                  }}
                                >
                                  <b style={{ fontWeight: "700" }}>{"OK"}</b>
                                  <span style={{ fontWeight: "500", color: "var(--soft)" }}>
                                    {"Play or stop"}
                                  </span>
                                </li>
                                <li
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    fontSize: "16px",
                                    lineHeight: "21px",
                                  }}
                                >
                                  <b style={{ fontWeight: "700" }}>{"Left, right"}</b>
                                  <span style={{ fontWeight: "500", color: "var(--soft)" }}>
                                    {"Change station"}
                                  </span>
                                </li>
                              </ul>
                              <div style={{ position: "absolute", left: "260px", top: "560px" }}>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={v.isLate}
                                  aria-label="Evening look"
                                  onClick={v.sky}
                                  className="key flip "
                                >
                                  <span className="well">
                                    <span className="knob" style={{ transform: v.sun }} />
                                    <i>
                                      <svg
                                        aria-hidden="true"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        style={{ display: "block" }}
                                      >
                                        <circle cx="12" cy="12" r="4.6" fill="currentColor" />
                                        <path
                                          d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.35 5.35l1.85 1.85M16.8 16.8l1.85 1.85M5.35 18.65l1.85-1.85M16.8 7.2l1.85-1.85"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                          strokeLinecap="round"
                                        />
                                      </svg>
                                    </i>
                                    <i>
                                      <svg
                                        aria-hidden="true"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        style={{ display: "block" }}
                                      >
                                        <path
                                          d="M19.6 14.6A8 8 0 0 1 9.4 4.4a8 8 0 1 0 10.2 10.2z"
                                          fill="currentColor"
                                        />
                                      </svg>
                                    </i>
                                  </span>
                                </button>
                              </div>
                              <div
                                aria-hidden="true"
                                className="tile"
                                style={{
                                  position: "absolute",
                                  left: "434px",
                                  top: "46px",
                                  width: "854.0px",
                                  height: "488.24999999999994px",
                                  boxSizing: "border-box",
                                  borderRadius: "15px",
                                  background:
                                    "linear-gradient(180deg, #2a2d33, #08090b 20%, #08090b 80%, #1c1e23)",
                                  boxShadow:
                                    "0 28px 50px -12px rgba(6,8,30,.62), inset 0 0 0 1px rgba(255,255,255,.12)",
                                }}
                              >
                                <div
                                  className={v.tv}
                                  style={{
                                    position: "absolute",
                                    left: "9px",
                                    top: "9px",
                                    width: "836.0px",
                                    height: "470.2px",
                                    overflow: "hidden",
                                    borderRadius: "6px",
                                    background: "#000",
                                    fontFamily: "Outfit, 'Instrument Sans', Arial, sans-serif",
                                    fontWeight: "600",
                                  }}
                                >
                                  <div
                                    style={{
                                      position: "absolute",
                                      inset: "0",
                                      transform: v.wake,
                                      transition: "transform .38s cubic-bezier(.2,.8,.3,1)",
                                    }}
                                  >
                                    <img
                                      src="/work/preload-2.webp"
                                      alt=""
                                      draggable="false"
                                      style={{
                                        position: "absolute",
                                        left: "0",
                                        top: "0",
                                        width: "100%",
                                        height: "100%",
                                        display: "block",
                                      }}
                                      loading="lazy"
                                    />
                                    <img
                                      src="/work/preload-4.webp"
                                      alt=""
                                      className="lit"
                                      draggable="false"
                                      style={{
                                        position: "absolute",
                                        left: "0",
                                        top: "0",
                                        width: "457.19px",
                                        height: "100%",
                                        display: "block",
                                      }}
                                      loading="lazy"
                                    />
                                    <span
                                      style={{
                                        position: "absolute",
                                        left: "139.33px",
                                        top: "372.72px",
                                        width: "60.96px",
                                        height: "67.05px",
                                        background:
                                          "url(/work/seats-light.webp) -0.00px 0 / 191.58px 67.05px",
                                        opacity: v.pb,
                                      }}
                                    />
                                    <span
                                      style={{
                                        position: "absolute",
                                        left: "200.29px",
                                        top: "372.72px",
                                        width: "69.67px",
                                        height: "67.05px",
                                        background:
                                          "url(/work/seats-light.webp) -60.96px 0 / 191.58px 67.05px",
                                        opacity: v.pm,
                                      }}
                                    />
                                    <span
                                      style={{
                                        position: "absolute",
                                        left: "269.96px",
                                        top: "372.72px",
                                        width: "60.96px",
                                        height: "67.05px",
                                        background:
                                          "url(/work/seats-light.webp) -130.62px 0 / 191.58px 67.05px",
                                        opacity: v.pn,
                                      }}
                                    />
                                    <div
                                      style={{
                                        position: "absolute",
                                        inset: "0",
                                        opacity: v.lamp,
                                        transition: "opacity .7s",
                                      }}
                                    >
                                      <img
                                        src="/work/preload-3.webp"
                                        alt=""
                                        draggable="false"
                                        style={{
                                          position: "absolute",
                                          left: "0",
                                          top: "0",
                                          width: "100%",
                                          height: "100%",
                                          display: "block",
                                        }}
                                        loading="lazy"
                                      />
                                      <img
                                        src="/work/preload-5.webp"
                                        alt=""
                                        className="lit"
                                        draggable="false"
                                        style={{
                                          position: "absolute",
                                          left: "0",
                                          top: "0",
                                          width: "457.19px",
                                          height: "100%",
                                          display: "block",
                                        }}
                                        loading="lazy"
                                      />
                                      <span
                                        style={{
                                          position: "absolute",
                                          left: "139.33px",
                                          top: "372.72px",
                                          width: "60.96px",
                                          height: "67.05px",
                                          background:
                                            "url(/work/seats-dark.webp) -0.00px 0 / 191.58px 67.05px",
                                          opacity: v.pb,
                                        }}
                                      />
                                      <span
                                        style={{
                                          position: "absolute",
                                          left: "200.29px",
                                          top: "372.72px",
                                          width: "69.67px",
                                          height: "67.05px",
                                          background:
                                            "url(/work/seats-dark.webp) -60.96px 0 / 191.58px 67.05px",
                                          opacity: v.pm,
                                        }}
                                      />
                                      <span
                                        style={{
                                          position: "absolute",
                                          left: "269.96px",
                                          top: "372.72px",
                                          width: "60.96px",
                                          height: "67.05px",
                                          background:
                                            "url(/work/seats-dark.webp) -130.62px 0 / 191.58px 67.05px",
                                          opacity: v.pn,
                                        }}
                                      />
                                    </div>
                                    <svg
                                      aria-hidden="true"
                                      viewBox="0 0 48 48"
                                      style={{
                                        position: "absolute",
                                        left: "158.05px",
                                        top: "394.05px",
                                        width: "23.51px",
                                        height: "23.51px",
                                        opacity: "1",
                                      }}
                                    >
                                      <path d="M34 10L14 24l20 14zM10 10h5v28h-5z" fill="var(--ic)" />
                                    </svg>
                                    <svg
                                      aria-hidden="true"
                                      viewBox="0 0 48 48"
                                      style={{
                                        position: "absolute",
                                        left: "219.88px",
                                        top: "390.57px",
                                        width: "30.48px",
                                        height: "30.48px",
                                        opacity: v.go1,
                                      }}
                                    >
                                      <path d="M15 9l24 15-24 15z" fill="#fff" />
                                    </svg>
                                    <svg
                                      aria-hidden="true"
                                      viewBox="0 0 48 48"
                                      style={{
                                        position: "absolute",
                                        left: "219.88px",
                                        top: "390.57px",
                                        width: "30.48px",
                                        height: "30.48px",
                                        opacity: v.go2,
                                      }}
                                    >
                                      <path
                                        d="M16 12h16a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"
                                        fill="#fff"
                                      />
                                    </svg>
                                    <svg
                                      aria-hidden="true"
                                      viewBox="0 0 48 48"
                                      style={{
                                        position: "absolute",
                                        left: "288.68px",
                                        top: "394.05px",
                                        width: "23.51px",
                                        height: "23.51px",
                                        opacity: "1",
                                      }}
                                    >
                                      <path d="M14 10l20 14-20 14zM33 10h5v28h-5z" fill="var(--ic)" />
                                    </svg>
                                    <span
                                      className="show"
                                      style={{
                                        position: "absolute",
                                        left: "233.24px",
                                        top: "161.77px",
                                        width: "94.05px",
                                        height: "56.85px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontWeight: "800",
                                        fontSize: v.freqS,
                                        lineHeight: "1",
                                        color: "#ffc48c",
                                        transform: "skewY(-.6deg)",
                                      }}
                                    >
                                      {v.freq}
                                    </span>
                                    <span
                                      style={{
                                        position: "absolute",
                                        left: "285.08px",
                                        top: "239.10px",
                                        width: "40.13px",
                                        height: "41.80px",
                                        transform: v.knob,
                                        transition: "transform .5s",
                                      }}
                                    >
                                      <span
                                        style={{
                                          position: "absolute",
                                          left: "18.81px",
                                          top: "3.76px",
                                          width: "2.51px",
                                          height: "13.38px",
                                          borderRadius: "1px",
                                          background: "#1b1512",
                                        }}
                                      />
                                    </span>
                                    <span
                                      style={{
                                        position: "absolute",
                                        left: "487.67px",
                                        top: "57.47px",
                                        fontSize: "15.67px",
                                        lineHeight: "20.06px",
                                        color: "var(--soft)",
                                      }}
                                    >
                                      {v.stat}
                                    </span>
                                    <span
                                      style={{
                                        position: "absolute",
                                        left: "487.67px",
                                        top: "80.05px",
                                        height: "56.85px",
                                        display: "flex",
                                        alignItems: "center",
                                        fontWeight: "800",
                                        fontSize: v.nmS,
                                        lineHeight: "1",
                                        letterSpacing: "-.03em",
                                        whiteSpace: "nowrap",
                                        color: "var(--ink)",
                                      }}
                                    >
                                      {v.nm}
                                    </span>
                                    <span
                                      style={{
                                        position: "absolute",
                                        left: "487.67px",
                                        top: "141.07px",
                                        fontWeight: "500",
                                        fontSize: "15.67px",
                                        lineHeight: "20.06px",
                                        whiteSpace: "nowrap",
                                        color: "var(--soft)",
                                      }}
                                    >
                                      {v.what}
                                    </span>
                                    <div
                                      style={{
                                        position: "absolute",
                                        left: "461.54px",
                                        top: "173.68px",
                                        width: "332.64px",
                                        height: "250.80px",
                                        overflow: "hidden",
                                      }}
                                    >
                                      <span
                                        className="chosen"
                                        style={{
                                          position: "absolute",
                                          left: "12.19px",
                                          right: "12.19px",
                                          top: "1.67px",
                                          height: "38.46px",
                                          borderRadius: "14.21px",
                                          transform: v.bar,
                                          transition: "transform .15s",
                                        }}
                                      />
                                      <div
                                        style={{
                                          position: "absolute",
                                          left: "0",
                                          right: "0",
                                          top: "0",
                                          transform: v.roll,
                                          transition: "transform .15s",
                                        }}
                                      >
                                        {(v.list || []).map((l, index) => (
                                          <Fragment key={index}>
                                            <div
                                              className={l.cls}
                                              style={{
                                                height: "41.80px",
                                                lineHeight: "41.80px",
                                                padding: "0 26.12px",
                                                fontSize: "17.42px",
                                              }}
                                            >
                                              {l.n}
                                              <b
                                                style={{
                                                  position: "absolute",
                                                  right: "26.12px",
                                                  top: "0",
                                                  fontSize: "15.05px",
                                                  fontWeight: "600",
                                                }}
                                              >
                                                {l.f}
                                              </b>
                                            </div>
                                          </Fragment>
                                        ))}
                                      </div>
                                    </div>
                                    <span
                                      style={{
                                        position: "absolute",
                                        inset: "0",
                                        background: "#fff",
                                        opacity: v.awake,
                                        transition: "opacity .55s .25s",
                                        pointerEvents: "none",
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                              <p
                                role="status"
                                style={{
                                  position: "absolute",
                                  width: "1px",
                                  height: "1px",
                                  margin: "0",
                                  overflow: "hidden",
                                  clipPath: "inset(50%)",
                                }}
                              >
                                {v.nm}
                                {", "}
                                {v.stat}
                              </p>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "434px",
                                  top: "564.25px",
                                  width: "520px",
                                  margin: "0",
                                  fontSize: "16px",
                                  lineHeight: "44px",
                                  fontWeight: "500",
                                  color: "var(--soft)",
                                }}
                              >
                                {"You hear the tuning here. The stations play live on the finished site."}
                              </p>
                              <div
                                style={{
                                  position: "absolute",
                                  left: "1092.0px",
                                  top: "564.25px",
                                  width: "196px",
                                  textAlign: "right",
                                }}
                              >
                                <a
                                  href="https://github.com/bennhinn/my-tv-app"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="key more"
                                  style={{ fontSize: "17px" }}
                                >
                                  {"Code, in JavaScript"}
                                  <svg
                                    aria-hidden="true"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 16 16"
                                    style={{ display: "inline-block", marginLeft: "7px" }}
                                  >
                                    <path
                                      d="M5 11L11.5 4.5M6 4.5h5.5V10"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="1.8"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      {v.w3 && (
                        <>
                          <div
                            className="card"
                            style={{
                              width: "1312px",
                              height: "660px",
                              transform: "scale(1.07927)",
                              transformOrigin: "0 0",
                              boxShadow: "none",
                              willChange: "auto",
                            }}
                          >
                            <div
                              style={{
                                position: "absolute",
                                inset: "0",
                                color: "#0b3b38",
                                background:
                                  "radial-gradient(46% 62% at 66% 46%, #ffffff 0%, rgba(255,255,255,0) 72%), linear-gradient(150deg, #dffaf2 0%, #c4f1e8 45%, #97ded5 100%)",
                              }}
                            >
                              <div style={{ position: "absolute", left: "56px", top: "52px" }}>
                                <svg aria-hidden="true" width="66" height="66" viewBox="0 0 48 48">
                                  <path
                                    d="M24 43S5 31.5 5 18.2C5 11.4 10 7 15.4 7c3.7 0 6.8 2 8.6 5.2C25.800 9 28.900 7 32.600 7 38 7 43 11.400 43 18.200 43 31.500 24 43 24 43z"
                                    fill="#12a595"
                                  />
                                  <path
                                    d="M24 15v16M16 23h16"
                                    stroke="#fff"
                                    strokeWidth="5.200"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              </div>
                              <h3
                                style={{
                                  position: "absolute",
                                  left: "56px",
                                  top: "132px",
                                  width: "420px",
                                  margin: "0",
                                  fontSize: "50px",
                                  lineHeight: "52px",
                                  fontWeight: "700",
                                  letterSpacing: "-.045em",
                                }}
                              >
                                {"Umoja+"}
                                <br />
                                {"Lifeline"}
                              </h3>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "56px",
                                  top: "256px",
                                  width: "366px",
                                  margin: "0",
                                  fontSize: "20px",
                                  lineHeight: "29px",
                                  fontWeight: "550",
                                }}
                              >
                                {
                                  "A design for a health app, in 13 linked screens: find a doctor, keep family informed, ask for help. It uses sample data and can’t call for help."
                                }
                              </p>
                              <div
                                style={{ position: "absolute", left: "56px", top: "424px", width: "400px" }}
                              >
                                <p
                                  role="status"
                                  style={{
                                    margin: "0 0 18px",
                                    fontSize: "26px",
                                    lineHeight: "32px",
                                    fontWeight: "700",
                                    letterSpacing: "-.02em",
                                  }}
                                >
                                  {v.umSay}
                                </p>
                                {v.sosOff && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={v.again}
                                      className="key again"
                                      style={{
                                        height: "52px",
                                        padding: "0 26px",
                                        borderRadius: "26px",
                                        background: "#0b5f58",
                                        color: "#fff",
                                        fontSize: "17px",
                                        fontWeight: "700",
                                        boxShadow:
                                          "0 12px 20px -10px rgba(6,60,58,.8), inset 0 1.5px 1px rgba(255,255,255,.35)",
                                        whiteSpace: "nowrap",
                                      }}
                                    >
                                      {"Start again"}
                                    </button>
                                  </>
                                )}
                              </div>
                              <div style={{ position: "absolute", left: "56px", top: "566px" }}>
                                <a
                                  href="https://github.com/bennhinn/umoja-lifeline"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="key more"
                                  style={{ fontSize: "17px" }}
                                >
                                  {"Code on GitHub"}
                                  <svg
                                    aria-hidden="true"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 16 16"
                                    style={{ display: "inline-block", marginLeft: "7px" }}
                                  >
                                    <path
                                      d="M5 11L11.5 4.5M6 4.5h5.5V10"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="1.8"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </a>
                              </div>
                              {(v.shots || []).map((p, index) => (
                                <Fragment key={index}>
                                  <div
                                    style={{
                                      position: "absolute",
                                      left: "726.0px",
                                      top: "42px",
                                      width: "284px",
                                      height: "596px",
                                      zIndex: p.z,
                                      opacity: p.o,
                                      transform: p.at,
                                      transition: "transform .75s cubic-bezier(.3,1.05,.4,1), opacity .4s",
                                    }}
                                  >
                                    <div
                                      className="tile"
                                      style={{
                                        position: "absolute",
                                        inset: "0",
                                        borderRadius: "46px",
                                        background:
                                          "linear-gradient(120deg, #35514f, #10201f 30%, #10201f 70%, #2c4442)",
                                        boxShadow:
                                          "0 34px 50px -20px rgba(6,60,58,.6), inset 0 0 0 1px rgba(255,255,255,.25)",
                                        transform: p.in,
                                      }}
                                    >
                                      <img
                                        src={p.src}
                                        alt={p.alt}
                                        draggable="false"
                                        style={{
                                          position: "absolute",
                                          left: "8px",
                                          top: "8px",
                                          width: "268px",
                                          height: "580px",
                                          borderRadius: "39px",
                                          display: "block",
                                        }}
                                      />
                                      <span
                                        style={{
                                          position: "absolute",
                                          inset: "0",
                                          borderRadius: "inherit",
                                          background: "#c4f1e8",
                                          opacity: p.veil,
                                          transition: "opacity .5s",
                                          pointerEvents: "none",
                                        }}
                                      />
                                    </div>
                                  </div>
                                </Fragment>
                              ))}
                              {v.sosOn && (
                                <>
                                  <button
                                    type="button"
                                    aria-label="Hold SOS"
                                    onPointerDown={v.hold0}
                                    onPointerUp={v.drop0}
                                    onPointerCancel={v.drop0}
                                    onClick={v.tapped}
                                    onContextMenu={v.noMenu}
                                    className="key sos"
                                    style={{
                                      left: "891.9px",
                                      top: "217.7px",
                                      width: "92px",
                                      height: "92px",
                                      position: "absolute",
                                      zIndex: "12",
                                      transform: v.squash,
                                      transition: "transform .15s",
                                    }}
                                  >
                                    <svg
                                      aria-hidden="true"
                                      width="92"
                                      height="92"
                                      style={{ display: "block", transform: "rotate(-90deg)" }}
                                    >
                                      <circle
                                        cx="46.0"
                                        cy="46.0"
                                        r="42.0"
                                        fill="none"
                                        stroke="#fff"
                                        strokeWidth="6"
                                        pathLength="100"
                                        strokeDasharray="100"
                                        strokeDashoffset={v.ring}
                                        strokeLinecap="butt"
                                        style={{ transition: `stroke-dashoffset ${v.ringMs} linear` }}
                                      />
                                    </svg>
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                          <div
                            className="m-pane"
                            style={{
                              bottom: "0px",
                              background: "#e6f7f4",
                              color: "#0b3b38",
                              visibility: v.v1_,
                            }}
                          >
                            <p className="m-wait">
                              {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                              {v.okR && <>{"Loading the screens"}</>}
                            </p>
                            <iframe
                              className="m-frame"
                              data-k="umoja_app"
                              title="Umoja+ Lifeline: use the app"
                            />
                          </div>
                          <div
                            className="m-pane"
                            style={{
                              bottom: "0px",
                              background: "#e6f7f4",
                              color: "#0b3b38",
                              visibility: v.v2_,
                            }}
                          >
                            <p className="m-wait">
                              {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                              {v.okR && <>{"Loading the screens"}</>}
                            </p>
                            <iframe
                              className="m-frame"
                              data-k="umoja_page"
                              title="Umoja+ Lifeline: all 13 screens"
                            />
                          </div>
                        </>
                      )}
                      {v.w4 && (
                        <>
                          <div
                            className="card"
                            style={{ width: "100%", height: "100%", boxShadow: "none", willChange: "auto" }}
                          >
                            <div
                              className="m-term"
                              style={{
                                position: "absolute",
                                inset: "0",
                                background: "#0b0e12",
                                color: "#eef1f5",
                              }}
                            >
                              <div
                                style={{
                                  position: "absolute",
                                  left: "0px",
                                  top: "0px",
                                  width: "1010px",
                                  height: "710px",
                                  display: "flex",
                                  flexDirection: "column",
                                  fontSize: "15px",
                                  lineHeight: "21.5px",
                                }}
                              >
                                <div
                                  role="log"
                                  aria-label="What the simulator answered"
                                  tabIndex={0}
                                  className="m-out scrolls"
                                />
                                <label className="m-line">
                                  <span className="m-prompt">{"Switch#"}</span>
                                  <input
                                    type="text"
                                    aria-label="Type a command"
                                    placeholder="Type a command, or ? for the list"
                                    autoComplete="off"
                                    autocapitalize="off"
                                    spellCheck="false"
                                    onKeyDown={v.enterCmd}
                                  />
                                </label>
                              </div>
                              <div
                                style={{
                                  position: "absolute",
                                  left: "1010px",
                                  right: "0",
                                  top: "0",
                                  bottom: "0",
                                  boxSizing: "border-box",
                                  padding: "44px 40px 0",
                                  background: "#161a20",
                                  boxShadow: "inset 1px 0 0 rgba(255,255,255,.10)",
                                }}
                              >
                                <h3
                                  style={{
                                    margin: "0",
                                    fontSize: "40px",
                                    lineHeight: "42px",
                                    fontWeight: "700",
                                    letterSpacing: "-.04em",
                                  }}
                                >
                                  {"Switch simulator"}
                                </h3>
                                <p
                                  style={{
                                    margin: "18px 0 0",
                                    fontSize: "18px",
                                    lineHeight: "27px",
                                    fontWeight: "500",
                                    color: "#c9d0d9",
                                  }}
                                >
                                  {
                                    "Practise on a Cisco-style network switch without buying one. Written in Python. The answers here were recorded from the real program."
                                  }
                                </p>{" "}
                                <a
                                  href="https://github.com/bennhinn/CLI-based-network-switch-simulator"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="key"
                                  style={{
                                    whiteSpace: "nowrap",
                                    fontWeight: "700",
                                    textDecoration: "underline",
                                    textUnderlineOffset: "3px",
                                  }}
                                >
                                  {"See the code"}
                                </a>
                                {v.lostX && (
                                  <>
                                    <p style={{ margin: "0", color: "#ffb0a6" }}>
                                      {"The terminal couldn’t load. Close this window and open it again."}
                                    </p>
                                  </>
                                )}
                                <p
                                  style={{
                                    margin: "30px 0 12px",
                                    fontSize: "16px",
                                    fontWeight: "600",
                                    color: "#aab3be",
                                  }}
                                >
                                  {"Try these, top to bottom"}
                                </p>
                                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                  <button
                                    type="button"
                                    onClick={v.chip0}
                                    className="key m-chip"
                                    style={{
                                      minHeight: "50px",
                                      width: "100%",
                                      padding: "0 18px",
                                      fontSize: "16.5px",
                                      justifyContent: "flex-start",
                                    }}
                                  >
                                    {"See what is plugged in"}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={v.chip1}
                                    className="key m-chip"
                                    style={{
                                      minHeight: "50px",
                                      width: "100%",
                                      padding: "0 18px",
                                      fontSize: "16.5px",
                                      justifyContent: "flex-start",
                                    }}
                                  >
                                    {"Flood port 2 with fake devices"}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={v.chip2}
                                    className="key m-chip"
                                    style={{
                                      minHeight: "50px",
                                      width: "100%",
                                      padding: "0 18px",
                                      fontSize: "16.5px",
                                      justifyContent: "flex-start",
                                    }}
                                  >
                                    {"See what the switch did"}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={v.chip3}
                                    className="key m-chip"
                                    style={{
                                      minHeight: "50px",
                                      width: "100%",
                                      padding: "0 18px",
                                      fontSize: "16.5px",
                                      justifyContent: "flex-start",
                                    }}
                                  >
                                    {"Bring the port back"}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={v.chip4}
                                    className="key m-chip"
                                    style={{
                                      minHeight: "50px",
                                      width: "100%",
                                      padding: "0 18px",
                                      fontSize: "16.5px",
                                      justifyContent: "flex-start",
                                    }}
                                  >
                                    {"Explain a command"}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      {v.w5 && (
                        <>
                          <div
                            className="card"
                            style={{ width: "100%", height: "100%", boxShadow: "none", willChange: "auto" }}
                          >
                            <div
                              className="m-pane"
                              style={{
                                bottom: "46px",
                                background: "#f3f1ea",
                                color: "#254939",
                                visibility: v.v0_,
                              }}
                            >
                              <p className="m-wait">
                                {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                                {v.okR && <>{"Loading the screens"}</>}
                              </p>
                              <iframe
                                className="m-frame"
                                data-k="relay_app"
                                title="Relay, the clickable design"
                              />
                            </div>
                            <div
                              className="m-pane"
                              style={{
                                bottom: "46px",
                                background: "#f3f1ea",
                                color: "#254939",
                                visibility: v.v1_,
                              }}
                            >
                              <p className="m-wait">
                                {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                                {v.okR && <>{"Loading the screens"}</>}
                              </p>
                              <iframe className="m-frame" data-k="relay_page" title="Relay, all 17 screens" />
                            </div>
                            <div className="m-info" style={{ height: "46px", padding: "0 20px" }}>
                              <p>
                                {
                                  "A design for families who share the care of someone they love. Sample people and data."
                                }
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                      {v.w6 && (
                        <>
                          <div
                            className="card"
                            style={{ width: "100%", height: "100%", boxShadow: "none", willChange: "auto" }}
                          >
                            <div
                              className="m-pane"
                              style={{
                                bottom: "46px",
                                background: "#fff",
                                color: "#4a5160",
                                visibility: "inherit",
                              }}
                            >
                              <p className="m-wait">
                                {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                                {v.okR && <>{"Loading the screens"}</>}
                              </p>
                              <iframe
                                className="m-frame"
                                data-k="hospital"
                                title="Gertrude’s Children’s Hospital, the running app"
                              />
                            </div>
                            <div className="m-info" style={{ height: "46px", padding: "0 20px" }}>
                              <p>
                                {
                                  "An academic project, not the hospital’s own site. One system for parents and six kinds of staff. Every person and record here is made up."
                                }
                              </p>
                              <span>
                                <a
                                  href="https://gertrudes-children-hospital-web-bas.vercel.app/"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="m-link"
                                >
                                  {"Live site"}
                                </a>
                                <a
                                  href="https://github.com/bennhinn/Gertrudes-Children-Hospital-web-based-system"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="m-link"
                                >
                                  {"Code"}
                                </a>
                              </span>
                            </div>
                          </div>
                        </>
                      )}
                      {v.w7 && (
                        <>
                          <div
                            className="card"
                            style={{ width: "100%", height: "100%", boxShadow: "none", willChange: "auto" }}
                          >
                            <div className="m-pane " style={{ bottom: "46px", background: "#fdfefe" }}>
                              <img
                                src="/work/shopokoa.webp"
                                alt="The ShopOkoa home page: Your local marketplace, reimagined, with three phones showing the app"
                                draggable="false"
                                style={{
                                  display: "block",
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  objectPosition: "50% 0",
                                }}
                                loading="lazy"
                              />
                            </div>
                            <div className="m-info" style={{ height: "46px", padding: "0 20px" }}>
                              <p>
                                {
                                  "A Kenyan marketplace for neighbourhood shops, shoppers and delivery riders. I was a frontend developer on it at Dukatech, May to August 2024."
                                }
                              </p>
                              <span>
                                <a
                                  href="https://www.shopokoa.com/"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="m-link"
                                >
                                  {"Live site"}
                                </a>
                              </span>
                            </div>
                          </div>
                        </>
                      )}
                      {v.w8 && (
                        <>
                          <div
                            className="card"
                            style={{ width: "100%", height: "100%", boxShadow: "none", willChange: "auto" }}
                          >
                            <div
                              style={{
                                position: "absolute",
                                inset: "0",
                                color: "#f2f3f8",
                                background:
                                  "radial-gradient(700px 520px at 79% 40%, rgba(139,72,246,.34), rgba(139,72,246,0)), radial-gradient(620px 460px at 96% 96%, rgba(24,170,230,.22), rgba(24,170,230,0)), #090a10",
                              }}
                            >
                              <h3
                                style={{
                                  position: "absolute",
                                  left: "76px",
                                  top: "64px",
                                  margin: "0",
                                  fontSize: "74px",
                                  lineHeight: "76px",
                                  fontWeight: "700",
                                  letterSpacing: "-.05em",
                                }}
                              >
                                {"LearnTube"}
                              </h3>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "80px",
                                  top: "162px",
                                  width: "640px",
                                  margin: "0",
                                  fontSize: "21px",
                                  lineHeight: "31px",
                                  fontWeight: "500",
                                  color: "#ccd1de",
                                }}
                              >
                                {
                                  "Pick something to learn and it builds a study plan out of YouTube videos, then keeps track of what you watched, alone or with friends. These are the app’s real screens with sample data."
                                }
                              </p>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "80px",
                                  top: "312px",
                                  margin: "0",
                                  fontSize: "16px",
                                  fontWeight: "600",
                                  color: "#a4abbd",
                                }}
                              >
                                {"Tap around in the phone, or go straight to a screen"}
                              </p>
                              <div
                                role="group"
                                aria-label="Screens"
                                style={{
                                  position: "absolute",
                                  left: "80px",
                                  top: "348px",
                                  width: "700px",
                                  display: "flex",
                                  flexWrap: "wrap",
                                  gap: "10px",
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={v.go_login}
                                  aria-pressed={v.at_login}
                                  className="m-go"
                                >
                                  {"Sign in"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_home}
                                  aria-pressed={v.at_home}
                                  className="m-go"
                                >
                                  {"Home"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_goals}
                                  aria-pressed={v.at_goals}
                                  className="m-go"
                                >
                                  {"Your goals"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_goal}
                                  aria-pressed={v.at_goal}
                                  className="m-go"
                                >
                                  {"One goal, video by video"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_new}
                                  aria-pressed={v.at_new}
                                  className="m-go"
                                >
                                  {"New goal"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_subs}
                                  aria-pressed={v.at_subs}
                                  className="m-go"
                                >
                                  {"Subscriptions"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_prog}
                                  aria-pressed={v.at_prog}
                                  className="m-go"
                                >
                                  {"Watch history"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_groups}
                                  aria-pressed={v.at_groups}
                                  className="m-go"
                                >
                                  {"Groups"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_group}
                                  aria-pressed={v.at_group}
                                  className="m-go"
                                >
                                  {"One group"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_gg}
                                  aria-pressed={v.at_gg}
                                  className="m-go"
                                >
                                  {"Group goal and leaderboard"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_friends}
                                  aria-pressed={v.at_friends}
                                  className="m-go"
                                >
                                  {"Friends"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_reqs}
                                  aria-pressed={v.at_reqs}
                                  className="m-go"
                                >
                                  {"Friend requests"}
                                </button>
                                <button
                                  type="button"
                                  onClick={v.go_prof}
                                  aria-pressed={v.at_prof}
                                  className="m-go"
                                >
                                  {"Profile"}
                                </button>
                              </div>
                              <p
                                style={{
                                  position: "absolute",
                                  left: "80px",
                                  top: "620px",
                                  margin: "0",
                                  display: "flex",
                                  gap: "26px",
                                  fontSize: "18px",
                                }}
                              >
                                <a
                                  href="https://youtube-learning-app-one.vercel.app/"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="m-link"
                                  style={{ color: "#fff" }}
                                >
                                  {"Live site"}
                                </a>
                                <a
                                  href="https://github.com/bennhinn/Youtube-learning-app"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="m-link"
                                  style={{ color: "#fff" }}
                                >
                                  {"Code"}
                                </a>
                              </p>
                              <div
                                style={{
                                  position: "absolute",
                                  left: "918px",
                                  top: "10px",
                                  width: "412px",
                                  height: "690px",
                                  boxSizing: "border-box",
                                  borderRadius: "52px",
                                  background: "#000",
                                  boxShadow:
                                    "0 0 0 1.5px #4a4f5c, 0 0 0 5px #17191f, 0 34px 70px rgba(0,0,0,.6)",
                                }}
                              >
                                <div
                                  style={{
                                    position: "absolute",
                                    inset: "11px",
                                    borderRadius: "41px",
                                    overflow: "hidden",
                                    background: "#07080d",
                                    color: "#c3cad4",
                                  }}
                                >
                                  <p className="m-wait">
                                    {v.lostR && (
                                      <>{"This couldn’t load. Close the window and open it again."}</>
                                    )}
                                    {v.okR && <>{"Loading the screens"}</>}
                                  </p>
                                  <iframe
                                    className="m-frame"
                                    data-k="learntube"
                                    title="LearnTube, the running app"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      {v.w9 && (
                        <>
                          <div
                            className="card"
                            style={{ width: "100%", height: "100%", boxShadow: "none", willChange: "auto" }}
                          >
                            <div
                              className="m-pane"
                              style={{
                                bottom: "46px",
                                background: "#eef2f6",
                                color: "#4a5160",
                                visibility: v.v0_,
                              }}
                            >
                              <p className="m-wait">
                                {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                                {v.okR && <>{"Loading the screens"}</>}
                              </p>
                              <iframe
                                className="m-frame"
                                data-k="campus"
                                title="Smart Campus, the running app"
                              />
                            </div>
                            <div className="m-info" style={{ height: "46px", padding: "0 20px" }}>
                              <p>
                                {
                                  "The whole app, running here. Book a room, report a lost item, save an event. Made with Ann Wamuyu and Eve Galole."
                                }
                              </p>
                              <span>
                                <a
                                  href="https://smart-campus-service-portal.vercel.app/"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="m-link"
                                >
                                  {"Live site"}
                                </a>
                                <a
                                  href="https://github.com/bennhinn/Smart-campus-service-portal"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="m-link"
                                >
                                  {"Code"}
                                </a>
                              </span>
                            </div>
                          </div>
                        </>
                      )}
                      {v.w10 && (
                        <>
                          <div
                            className="card"
                            style={{ width: "100%", height: "100%", boxShadow: "none", willChange: "auto" }}
                          >
                            <div
                              className="m-pane"
                              style={{
                                bottom: "46px",
                                background: "#0d0914",
                                color: "#d8cfe6",
                                visibility: v.v0_,
                              }}
                            >
                              <p className="m-wait">
                                {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                                {v.okR && <>{"Loading the screens"}</>}
                              </p>
                              <iframe
                                className="m-frame"
                                data-k="musehub_app"
                                title="MuseHub, the clickable design"
                              />
                            </div>
                            <div
                              className="m-pane"
                              style={{
                                bottom: "46px",
                                background: "#0d0914",
                                color: "#d8cfe6",
                                visibility: v.v1_,
                              }}
                            >
                              <p className="m-wait">
                                {v.lostR && <>{"This couldn’t load. Close the window and open it again."}</>}
                                {v.okR && <>{"Loading the screens"}</>}
                              </p>
                              <iframe
                                className="m-frame"
                                data-k="musehub_page"
                                title="MuseHub, about the design"
                              />
                            </div>
                            <div className="m-info" style={{ height: "46px", padding: "0 20px" }}>
                              <p>
                                {
                                  "A concept for musicians: find people to play with, share sounds and work on a track together. Sample artists and data."
                                }
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </section>
                </>
              )}
            </div>
            <div className="m-dock">
              <span
                aria-hidden="true"
                className="m-bed"
                style={{
                  width: "1063.5px",
                  height: "97.8px",
                  bottom: "14px",
                  borderRadius: "29px",
                  background:
                    "linear-gradient(rgba(222,229,240,.20), rgba(222,229,240,.20)), url(/work/mac-wallpaper-blur.webp) 50% calc(100% + 14px) / 1440px 810px no-repeat, #30343c",
                }}
              />
              <span
                aria-hidden="true"
                className="m-sep"
                style={{ bottom: "35.0px", height: "57.6px", transform: "translateX(1150.0px)" }}
              />
              <button
                type="button"
                aria-label="Open MixPrep"
                data-i="0"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app0}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(206.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <img
                    alt=""
                    draggable="false"
                    src="/work/mixprep-icon.webp"
                    style={{
                      width: "114%",
                      height: "114%",
                      objectFit: "contain",
                      display: "block",
                      margin: "-7%",
                    }}
                    loading="lazy"
                  />
                </span>
              </button>
              <button
                type="button"
                aria-label="Open Seatly"
                data-i="1"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app1}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(292.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#9b7bff,#5a35d6)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="56%" height="56%">
                    <path
                      d="M11 9h26a5 5 0 0 1 5 5v20a4 4 0 0 1-4 4v3a2.500 2.500 0 0 1-5 0v-3H15v3a2.500 2.500 0 0 1-5 0v-3a4 4 0 0 1-4-4V14a5 5 0 0 1 5-5z"
                      fill="#fff"
                    />
                    <path d="M11 14h26v11H11z" fill="#6b45e0" />
                    <circle cx="14" cy="31.500" r="2.600" fill="#6b45e0" />
                    <circle cx="34" cy="31.500" r="2.600" fill="#6b45e0" />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                aria-label="Open My TV"
                data-i="2"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app2}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(378.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#dfe6f7,#aebbe0)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <img
                    alt=""
                    draggable="false"
                    src="/work/my-tv-radio.webp"
                    style={{ width: "86%", height: "86%", objectFit: "contain", display: "block" }}
                    loading="lazy"
                  />
                </span>
              </button>
              <button
                type="button"
                aria-label="Open Umoja+ Lifeline"
                data-i="3"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app3}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(464.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#2fc7b3,#0b8a7d)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="66%" height="66%">
                    <path
                      d="M24 43S5 31.500 5 18.200C5 11.400 10 7 15.400 7c3.700 0 6.800 2 8.600 5.200C25.800 9 28.900 7 32.600 7 38 7 43 11.400 43 18.200 43 31.500 24 43 24 43z"
                      fill="#fff"
                    />
                    <path d="M24 15v16M16 23h16" stroke="#0f9a8b" strokeWidth="5.200" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                aria-label="Open Switch simulator"
                data-i="4"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app4}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(550.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#2b2e35,#0b0c0f)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="74%" height="74%">
                    <path
                      d="M8 13l9 8-9 8"
                      fill="none"
                      stroke="#54e08a"
                      strokeWidth="4.600"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M22 30h14" stroke="#eef1f4" strokeWidth="4.600" strokeLinecap="round" />
                    <g fill="#54e08a">
                      <rect x="8" y="38" width="5" height="3.600" rx="1" />
                      <rect x="16" y="38" width="5" height="3.600" rx="1" />
                      <rect x="24" y="38" width="5" height="3.600" rx="1" fill="#e79a2b" />
                      <rect x="32" y="38" width="5" height="3.600" rx="1" opacity=".35" />
                    </g>
                  </svg>
                </span>
              </button>
              <button
                type="button"
                aria-label="Open Relay"
                data-i="5"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app5}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(636.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#4a8f6b,#23543b)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="70%" height="70%">
                    <path
                      d="M24 6c10.500 0 19 7 19 15.800S34.500 37.600 24 37.600c-1.800 0-3.600-.2-5.200-.6L10 42l1.600-8.200C7.500 31 5 26.700 5 21.800 5 13 13.500 6 24 6z"
                      fill="#f4efe4"
                    />
                    <path
                      d="M24 31s-8.600-5-8.600-10.600c0-2.900 2.200-4.900 4.600-4.900 1.700 0 3.200.9 4 2.400.8-1.500 2.300-2.400 4-2.400 2.400 0 4.600 2 4.600 4.900C32.600 26 24 31 24 31z"
                      fill="#2f6b4d"
                    />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                aria-label="Open Gertrude’s"
                data-i="6"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app6}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(722.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#7f8bff,#3f39d6)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="70%" height="70%">
                    <path d="M9 42V15a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v27z" fill="#fff" />
                    <path
                      d="M24 34.500s-9.500-5.600-9.500-12c0-3.300 2.500-5.500 5.100-5.500 1.900 0 3.500 1 4.400 2.700.9-1.700 2.500-2.700 4.400-2.700 2.600 0 5.100 2.200 5.100 5.500 0 6.400-9.500 12-9.500 12z"
                      fill="#ff5b7f"
                    />
                    <path
                      d="M17 12V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="3.400"
                    />
                    <path d="M20 42v-4h8v4z" fill="#3f39d6" />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                aria-label="Open ShopOkoa"
                data-i="7"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app7}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(808.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#ffffff,#dfe9e3)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="72%" height="72%">
                    <path
                      d="M9 16h30l2.400 22.500a4 4 0 0 1-4 4.500H10.600a4 4 0 0 1-4-4.500z"
                      fill="#0a8a45"
                    />
                    <path
                      d="M16.500 20v-6a7.500 7.500 0 0 1 15 0v6"
                      fill="none"
                      stroke="#e8262f"
                      strokeWidth="3.800"
                      strokeLinecap="round"
                    />
                    <path
                      d="M17 31.500l5 5 9.500-10"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                aria-label="Open LearnTube"
                data-i="8"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app8}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(894.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(140deg,#a855f7 10%,#6366f1 55%,#22b8f0)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="68%" height="68%">
                    <path
                      d="M24 14c-4-3.600-9.500-4.600-17-4.600v26c7.500 0 13 1 17 4.600 4-3.600 9.500-4.600 17-4.600v-26c-7.500 0-13 1-17 4.600z"
                      fill="#fff"
                    />
                    <path d="M20 18.500v12l10.500-6z" fill="#7a4cf3" />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                aria-label="Open Smart Campus"
                data-i="9"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app9}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(980.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#1c3350,#0b1626)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="74%" height="74%">
                    <path
                      d="M24 5l16.500 9.500v19L24 43 7.500 33.500v-19z"
                      fill="none"
                      stroke="#20c3ae"
                      strokeWidth="3.600"
                      strokeLinejoin="round"
                    />
                    <path d="M24 14.500l9 5.200v8.600l-9 5.200-9-5.200v-8.600z" fill="#20c3ae" />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                aria-label="Open MuseHub"
                data-i="10"
                onFocus={v.foc}
                onBlur={v.blr}
                onClick={v.app10}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(1066.05px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(145deg,#ff9a6b,#f0468f 52%,#7a3df0)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="72%" height="72%">
                    <path
                      d="M8 36V15.500c0-2.400 3-3.400 4.400-1.500L24 30l11.600-16c1.400-1.900 4.400-.9 4.400 1.500V36"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="24" cy="12" r="3.600" fill="#fff" />
                  </svg>
                </span>
              </button>
              <a
                href="https://github.com/bennhinn"
                target="_blank"
                rel="noreferrer"
                aria-label="My GitHub"
                data-i="11"
                onFocus={v.foc}
                onBlur={v.blr}
                className="m-app "
                style={{
                  left: "0",
                  top: "0",
                  width: "72px",
                  height: "72px",
                  borderRadius: "16.9px",
                  transform: "translate(1161.95px, 710.20px)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    borderRadius: "16.9px",
                    background: "linear-gradient(160deg,#3c4048,#15161a)",
                    boxShadow:
                      "0 4.3px 10.1px rgba(0,0,0,.42), inset 0 1.5px 1px rgba(255,255,255,.42), inset 0 -1.5px 2px rgba(0,0,0,.22)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="66%" height="66%">
                    <path
                      fill="#fff"
                      d="M12 1.500A10.500 10.500 0 0 0 8.700 22c.5.100.700-.200.700-.500v-1.900c-2.900.600-3.500-1.300-3.500-1.300-.500-1.200-1.200-1.500-1.200-1.500-1-.700.100-.700.100-.700 1 .100 1.600 1.100 1.600 1.100.9 1.600 2.500 1.200 3.100.9.100-.700.400-1.200.700-1.400-2.300-.300-4.800-1.200-4.800-5.200 0-1.100.400-2.100 1.100-2.800-.100-.300-.500-1.300.100-2.800 0 0 .9-.300 2.900 1.100a10 10 0 0 1 5.200 0c2-1.400 2.900-1.100 2.900-1.100.600 1.500.200 2.500.100 2.800.7.700 1.100 1.700 1.100 2.800 0 4-2.500 4.900-4.800 5.200.400.300.700 1 .700 1.900v2.900c0 .300.200.600.700.500A10.500 10.500 0 0 0 12 1.500z"
                    />
                  </svg>
                </span>
              </a>
              <b aria-hidden="true" className="m-tip" />
            </div>
            <canvas
              aria-hidden="true"
              className="m-genie"
              width="1440"
              height="810"
              style={{
                position: "absolute",
                left: "0",
                top: "0",
                width: "1440px",
                height: "810px",
                zIndex: "5",
                pointerEvents: "none",
              }}
            />
          </div>
          <div className="m-bar" style={{ height: "34px", padding: "0 20px", fontSize: "15.5px" }}>
            <nav aria-label="Menu" style={{ display: "flex", gap: "24px", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: "Anybody, sans-serif",
                  fontWeight: "900",
                  fontStretch: "135%",
                  fontSize: "1.16em",
                  lineHeight: "1",
                }}
              >
                {"B"}
              </span>
              <b style={{ fontWeight: "700" }}>{v.macApp}</b>
              <a href="#work" className="key" style={{ textDecoration: "none", lineHeight: "34px" }}>
                {"Work"}
              </a>
              <a href="#posters" className="key" style={{ textDecoration: "none", lineHeight: "34px" }}>
                {"Posters"}
              </a>
              <a href="#music" className="key" style={{ textDecoration: "none", lineHeight: "34px" }}>
                {"Music"}
              </a>
              <a href="#contact" className="key" style={{ textDecoration: "none", lineHeight: "34px" }}>
                {"Contact"}
              </a>
            </nav>
            <span style={{ display: "flex", gap: "18px", alignItems: "center" }}>
              <svg aria-hidden="true" width="19" height="15" viewBox="0 0 19 15">
                <path
                  d="M9.5 14.2l2.6-3.1a3.9 3.9 0 0 0-5.2 0zM4.700 8.400a7.200 7.200 0 0 1 9.600 0l1.600-1.900a9.700 9.700 0 0 0-12.800 0zM.9 3.900l1.500 1.700a10.900 10.900 0 0 1 14.200 0l1.500-1.700a13.300 13.300 0 0 0-17.200 0z"
                  fill="#fff"
                />
              </svg>
              <svg aria-hidden="true" width="29" height="14" viewBox="0 0 29 14">
                <rect
                  x=".8"
                  y=".8"
                  width="24"
                  height="12.4"
                  rx="3.8"
                  fill="none"
                  stroke="#fff"
                  strokeOpacity=".6"
                  strokeWidth="1.4"
                />
                <rect x="2.8" y="2.8" width="17" height="8.4" rx="2.2" fill="#fff" />
                <path
                  d="M26.600 4.600v4.800c1.300-.4 1.900-1.300 1.900-2.400s-.6-2-1.900-2.400z"
                  fill="#fff"
                  fillOpacity=".6"
                />
              </svg>
              <span>
                {v.day}
                {"  "}
                {v.clock}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
