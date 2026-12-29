import { Fragment } from "react";

export default function Lens({ v }) {
  return (
    <div
      style={{ position: "sticky", left: "0", top: "var(--gy)", width: "100%", height: "0", zIndex: "25" }}
    >
      <div
        aria-hidden="true"
        inert
        className="lens"
        style={{ width: v.lensSize, height: v.lensSize, transform: v.lensAt, opacity: v.lensOn }}
      >
        <div
          style={{
            position: "absolute",
            inset: "0",
            borderRadius: "50%",
            overflow: "hidden",
            background: "#0c0c0d",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "-28px",
              overflow: "hidden",
              background: "#0c0c0d",
              filter: v.lensBlur,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "0",
                top: "0",
                width: "390px",
                height: "21410px",
                transformOrigin: "0 0",
                transform: v.seen,
              }}
            >
              {v.hero2 && (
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
                      <div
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
                        <span
                          style={{
                            position: "absolute",
                            inset: "0",
                            background: o.img,
                            pointerEvents: "none",
                          }}
                        />
                      </div>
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
                            style={{
                              position: "absolute",
                              inset: "0",
                              display: "block",
                              overflow: "visible",
                            }}
                          >
                            <path d={k.d} fill="none" stroke="#fff" strokeOpacity=".10" strokeWidth="5" />
                            <path
                              d={k.d}
                              fill="none"
                              stroke="#05070c"
                              strokeOpacity=".10"
                              strokeWidth="2.4"
                            />
                            <path d={k.d} fill="none" stroke="url(#rim)" strokeWidth="1.6" />
                          </svg>
                        </span>
                      </span>
                    </Fragment>
                  ))}
                  {(v.keys || []).map((k, index) => (
                    <Fragment key={index}>
                      <div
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
                            style={{
                              position: "absolute",
                              inset: "0",
                              display: "block",
                              overflow: "visible",
                            }}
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
                      </div>
                    </Fragment>
                  ))}
                  <img
                    src="/hero/gown-and-neck.webp"
                    alt=""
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
                    <div style={{ position: "absolute", inset: "0", overflow: "hidden" }}>
                      <img
                        src="/hero/head-1.webp"
                        alt=""
                        decoding="sync"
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
                    <div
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
                        pointerEvents: "none",
                        touchAction: "manipulation",
                      }}
                    />
                  </div>
                </>
              )}
              {v.mid2 && (
                <>
                  <ul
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
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/a-fresh-start-sermon-series-poster.webp"
                        alt="A Fresh Start, sermon series poster"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/seatly-3d-seat-booking.webp"
                        alt="Seatly, 3D seat booking"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/mission-momentum-africa-event-poster.webp"
                        alt="Mission Momentum Africa, event poster"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/mixprep-app-icon.webp"
                        alt="MixPrep, app icon"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/huru-night-of-worship-poster.webp"
                        alt="HURU, night of worship poster"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/umoja-lifeline-health-app.webp"
                        alt="Umoja+ Lifeline, health app"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                  </ul>
                  <ul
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
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/karibu-april-church-poster.webp"
                        alt="Karibu April, church poster"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/my-tv-radio-player.webp"
                        alt="My TV, radio player"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/vacation-bible-school-poster.webp"
                        alt="Vacation Bible School poster"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/seatly-ticket-screens.webp"
                        alt="Seatly, ticket screens"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/2025-crossover-event-poster.webp"
                        alt="2025 Crossover, event poster"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                    <li
                      className="tile"
                      style={{
                        flex: "none",
                        width: "236px",
                        height: "179px",
                        borderRadius: "22px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src="/hero/tiles/shopokoa-marketplace-app.webp"
                        alt="ShopOkoa, marketplace app"
                        decoding="async"
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </li>
                  </ul>
                  {(v.acts || []).map((o, index) => (
                    <Fragment key={index}>
                      <div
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
                        <span
                          style={{
                            position: "absolute",
                            inset: "0",
                            background: o.img,
                            pointerEvents: "none",
                          }}
                        />
                      </div>
                    </Fragment>
                  ))}
                  <h2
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
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "0",
                        width: "0",
                        height: "0",
                        transform: v.hang,
                      }}
                    >
                      <div
                        className="key badge"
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
                          style={{
                            position: "absolute",
                            inset: "0",
                            transformStyle: "preserve-3d",
                            transform: v.face,
                          }}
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
                      </div>
                      <img
                        src="/about/badge-clip.webp"
                        alt=""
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
                  <div
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "1800px",
                      width: "366px",
                      height: "3288px",
                      clipPath: v.pan,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: "0",
                        borderRadius: "36px",
                        overflow: "hidden",
                        background:
                          "linear-gradient(168deg, #30343b 0%, #1d1f24 30%, #191b1f 66%, #24272d 100%)",
                      }}
                    >
                      {(v.acts || []).map((o, index) => (
                        <Fragment key={index}>
                          <span
                            style={{
                              position: "absolute",
                              left: "-12px",
                              top: "-1800px",
                              width: o.size,
                              height: o.size,
                              transform: o.at,
                              filter: "blur(9px)",
                              opacity: ".85",
                            }}
                          >
                            <span style={{ position: "absolute", inset: "0", background: o.img }} />
                          </span>
                        </Fragment>
                      ))}
                      <span
                        style={{
                          position: "absolute",
                          inset: "0",
                          background:
                            "linear-gradient(112deg, rgba(255,255,255,0) 20%, rgba(255,255,255,.05) 34%, rgba(255,255,255,.012) 40%, rgba(255,255,255,.03) 46%, rgba(255,255,255,0) 58%)",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          inset: "0",
                          borderRadius: "36px",
                          boxShadow:
                            "inset 0 1.5px 1px rgba(255,255,255,.34), inset 0 0 0 1px rgba(255,255,255,.10), inset 0 -1px 1px rgba(255,255,255,.12)",
                        }}
                      />
                    </div>
                    <div className="me" style={{ position: "absolute", inset: "0" }}>
                      <div style={{ position: "absolute", left: "22px", top: "500px", width: "322px" }}>
                        <p
                          style={{
                            margin: "0",
                            fontSize: "24px",
                            lineHeight: "31px",
                            fontWeight: "600",
                            letterSpacing: "-.022em",
                            whiteSpace: "nowrap",
                            color: "#949ca8",
                          }}
                        >
                          <span style={{ display: "block" }}>{"“Why does it have to work"}</span>{" "}
                          <span style={{ display: "block" }}>{"this way, and how could"}</span>{" "}
                          <span style={{ display: "block" }}>{"we make it better?”"}</span>
                        </p>
                        <div
                          aria-hidden="true"
                          style={{
                            margin: "0",
                            fontSize: "24px",
                            lineHeight: "31px",
                            fontWeight: "600",
                            letterSpacing: "-.022em",
                            whiteSpace: "nowrap",
                            position: "absolute",
                            inset: "0",
                            color: "#f6f7f9",
                            pointerEvents: "none",
                          }}
                        >
                          <span style={{ display: "block", WebkitMaskImage: v.li0, maskImage: v.li0 }}>
                            {"“Why does it have to work"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li1, maskImage: v.li1 }}>
                            {"this way, and how could"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li2, maskImage: v.li2 }}>
                            {"we make it better?”"}
                          </span>
                        </div>
                      </div>
                      <div style={{ position: "absolute", left: "22px", top: "614px", width: "322px" }}>
                        <p
                          style={{
                            margin: "0",
                            fontSize: "17px",
                            lineHeight: "27px",
                            fontWeight: "500",
                            letterSpacing: "-0.005em",
                            whiteSpace: "nowrap",
                            color: "#949ca8",
                          }}
                        >
                          <span style={{ display: "block" }}>{"I’m a software developer in Nairobi."}</span>{" "}
                          <span style={{ display: "block" }}>{"I ask that question every time I meet"}</span>{" "}
                          <span style={{ display: "block" }}>{"a slow portal or a service nobody can"}</span>{" "}
                          <span style={{ display: "block" }}>
                            {"rely on. I want to build "}
                            <span>{"systems"}</span>
                            {" people"}
                          </span>{" "}
                          <span style={{ display: "block" }}>{"can depend on, even on the busiest"}</span>{" "}
                          <span style={{ display: "block" }}>{"days, especially in hospitals and"}</span>{" "}
                          <span style={{ display: "block" }}>{"public services."}</span>
                        </p>
                        <div
                          aria-hidden="true"
                          style={{
                            margin: "0",
                            fontSize: "17px",
                            lineHeight: "27px",
                            fontWeight: "500",
                            letterSpacing: "-0.005em",
                            whiteSpace: "nowrap",
                            position: "absolute",
                            inset: "0",
                            color: "#f6f7f9",
                            pointerEvents: "none",
                          }}
                        >
                          <span style={{ display: "block", WebkitMaskImage: v.li3, maskImage: v.li3 }}>
                            {"I’m a software developer in Nairobi."}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li4, maskImage: v.li4 }}>
                            {"I ask that question every time I meet"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li5, maskImage: v.li5 }}>
                            {"a slow portal or a service nobody can"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li6, maskImage: v.li6 }}>
                            {"rely on. I want to build systems people"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li7, maskImage: v.li7 }}>
                            {"can depend on, even on the busiest"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li8, maskImage: v.li8 }}>
                            {"days, especially in hospitals and"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li9, maskImage: v.li9 }}>
                            {"public services."}
                          </span>
                        </div>
                      </div>
                      <div style={{ position: "absolute", left: "22px", top: "817px", width: "322px" }}>
                        <p
                          style={{
                            margin: "0",
                            fontSize: "17px",
                            lineHeight: "27px",
                            fontWeight: "500",
                            letterSpacing: "-0.005em",
                            whiteSpace: "nowrap",
                            color: "#949ca8",
                          }}
                        >
                          <span style={{ display: "block" }}>
                            {"I also play "}
                            <span>{"piano"}</span>
                            {", "}
                            <span>{"mix music"}</span>
                            {" and "}
                            <span>{"design"}</span>
                          </span>{" "}
                          <span style={{ display: "block" }}>{"posters. Music taught me detail and"}</span>{" "}
                          <span style={{ display: "block" }}>{"harmony. Design reminds me of the"}</span>{" "}
                          <span style={{ display: "block" }}>
                            {"person on the other side of the screen."}
                          </span>
                        </p>
                        <div
                          aria-hidden="true"
                          style={{
                            margin: "0",
                            fontSize: "17px",
                            lineHeight: "27px",
                            fontWeight: "500",
                            letterSpacing: "-0.005em",
                            whiteSpace: "nowrap",
                            position: "absolute",
                            inset: "0",
                            color: "#f6f7f9",
                            pointerEvents: "none",
                          }}
                        >
                          <span style={{ display: "block", WebkitMaskImage: v.li10, maskImage: v.li10 }}>
                            {"I also play piano, mix music and design"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li11, maskImage: v.li11 }}>
                            {"posters. Music taught me detail and"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li12, maskImage: v.li12 }}>
                            {"harmony. Design reminds me of the"}
                          </span>
                          <span style={{ display: "block", WebkitMaskImage: v.li13, maskImage: v.li13 }}>
                            {"person on the other side of the screen."}
                          </span>
                        </div>
                      </div>
                      <h3
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "972px",
                          margin: "0",
                          fontSize: "26px",
                          lineHeight: "31px",
                          fontWeight: "650",
                          letterSpacing: "-.02em",
                        }}
                      >
                        {"Let’s connect"}
                      </h3>
                      <div
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1090px",
                          width: "330px",
                          height: "96px",
                          display: "flex",
                          flexWrap: "wrap",
                          columnGap: "26px",
                          fontSize: "17px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            height: "48px",
                            textDecoration: "none",
                            fontWeight: "600",
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            style={{ flex: "none" }}
                          >
                            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                          </svg>
                          {"GitHub"}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            height: "48px",
                            textDecoration: "none",
                            fontWeight: "600",
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            style={{ flex: "none" }}
                          >
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                          {"LinkedIn"}
                        </div>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            height: "48px",
                            fontWeight: "600",
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            fillRule="evenodd"
                            style={{ flex: "none" }}
                          >
                            <path d="M12 2.500a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7zM12 7a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z" />
                          </svg>
                          {"Nairobi, Kenya"}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1218px",
                          width: "322px",
                          height: "1px",
                          background: "#3c414a",
                        }}
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1722px",
                          width: "322px",
                          height: "1px",
                          background: "#3c414a",
                        }}
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "2300px",
                          width: "322px",
                          height: "1px",
                          background: "#3c414a",
                        }}
                      />
                      <h3
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1754px",
                          margin: "0",
                          fontSize: "26px",
                          lineHeight: "31px",
                          fontWeight: "650",
                          letterSpacing: "-.02em",
                        }}
                      >
                        {"Career"}
                      </h3>
                      <div
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1804px",
                          width: "322px",
                          height: "492px",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "84px",
                            top: "11px",
                            width: "2px",
                            height: "410px",
                            background: "#474d57",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "83.5px",
                            top: "11px",
                            width: "3px",
                            height: "410px",
                            borderRadius: "2px",
                            background: "#ff2f4e",
                            boxShadow:
                              "0 0 6px rgba(255,47,78,.95), 0 0 18px 2px rgba(230,28,60,.75), 0 0 34px 5px rgba(213,28,56,.45)",
                            opacity: v.ron0,
                            clipPath: v.rail0,
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "45px",
                            top: "-29px",
                            width: "80px",
                            height: "80px",
                            borderRadius: "50%",
                            background:
                              "radial-gradient(circle, #ffffff 0 4%, #ff8b9b 8%, rgba(255,47,78,.72) 14%, rgba(230,28,60,.30) 34%, rgba(213,28,56,0) 68%)",
                            opacity: v.ton0,
                            transform: v.tip0,
                            pointerEvents: "none",
                          }}
                        />
                        <ol style={{ margin: "0", padding: "0", listStyle: "none" }}>
                          <li
                            className={v.en0_0}
                            style={{ position: "absolute", left: "0px", top: "0px", width: "322px" }}
                          >
                            <span
                              className="wash"
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "-26px",
                                top: "-51px",
                                width: "340px",
                                height: "124px",
                              }}
                            />
                            <span
                              className={v.dt0_0}
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "79px",
                                top: "5px",
                                width: "12px",
                                height: "12px",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "68px",
                                fontSize: "14.5px",
                                lineHeight: "23px",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <span className="gone">{"From Jan 2018 to "}</span>
                              <span className="when" style={{ display: "block", fontWeight: "650" }}>
                                {"Now"}
                              </span>
                              <span aria-hidden="true" style={{ display: "block", color: "#b8bfca" }}>
                                {"Jan 2018"}
                              </span>
                            </span>
                            <span
                              className="who"
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "17px",
                                lineHeight: "24px",
                                fontWeight: "650",
                                letterSpacing: "-.01em",
                              }}
                            >
                              {"Freelance"}
                            </span>
                            <span
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "15.5px",
                                lineHeight: "23px",
                                color: "#b8bfca",
                              }}
                            >
                              {"Graphic designer"}
                            </span>
                          </li>
                          <li
                            className={v.en0_1}
                            style={{ position: "absolute", left: "0px", top: "82px", width: "322px" }}
                          >
                            <span
                              className="wash"
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "-26px",
                                top: "-51px",
                                width: "340px",
                                height: "124px",
                              }}
                            />
                            <span
                              className={v.dt0_1}
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "79px",
                                top: "5px",
                                width: "12px",
                                height: "12px",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "68px",
                                fontSize: "14.5px",
                                lineHeight: "23px",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <span className="gone">{"From Aug 2024 to "}</span>
                              <span className="when" style={{ display: "block", fontWeight: "650" }}>
                                {"Now"}
                              </span>
                              <span aria-hidden="true" style={{ display: "block", color: "#b8bfca" }}>
                                {"Aug 2024"}
                              </span>
                            </span>
                            <span
                              className="who"
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "17px",
                                lineHeight: "24px",
                                fontWeight: "650",
                                letterSpacing: "-.01em",
                              }}
                            >
                              {"Grace Community Fellowship"}
                            </span>
                            <span
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "15.5px",
                                lineHeight: "23px",
                                color: "#b8bfca",
                              }}
                            >
                              {"Church sound, Ableton Live"}
                            </span>
                          </li>
                          <li
                            className={v.en0_2}
                            style={{ position: "absolute", left: "0px", top: "164px", width: "322px" }}
                          >
                            <span
                              className="wash"
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "-26px",
                                top: "-51px",
                                width: "340px",
                                height: "124px",
                              }}
                            />
                            <span
                              className={v.dt0_2}
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "79px",
                                top: "5px",
                                width: "12px",
                                height: "12px",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "68px",
                                fontSize: "14.5px",
                                lineHeight: "23px",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <span className="gone">{"From May 2026 to "}</span>
                              <span className="when" style={{ display: "block", fontWeight: "650" }}>
                                {"Aug 2026"}
                              </span>
                              <span aria-hidden="true" style={{ display: "block", color: "#b8bfca" }}>
                                {"May 2026"}
                              </span>
                            </span>
                            <span
                              className="who"
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "17px",
                                lineHeight: "24px",
                                fontWeight: "650",
                                letterSpacing: "-.01em",
                              }}
                            >
                              {"Kenya Revenue Authority"}
                            </span>
                            <span
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "15.5px",
                                lineHeight: "23px",
                                color: "#b8bfca",
                              }}
                            >
                              {"Intern, small taxpayers dept"}
                            </span>
                          </li>
                          <li
                            className={v.en0_3}
                            style={{ position: "absolute", left: "0px", top: "246px", width: "322px" }}
                          >
                            <span
                              className="wash"
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "-26px",
                                top: "-51px",
                                width: "340px",
                                height: "124px",
                              }}
                            />
                            <span
                              className={v.dt0_3}
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "79px",
                                top: "5px",
                                width: "12px",
                                height: "12px",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "68px",
                                fontSize: "14.5px",
                                lineHeight: "23px",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <span className="gone">{"From Sep 2024 to "}</span>
                              <span className="when" style={{ display: "block", fontWeight: "650" }}>
                                {"May 2025"}
                              </span>
                              <span aria-hidden="true" style={{ display: "block", color: "#b8bfca" }}>
                                {"Sep 2024"}
                              </span>
                            </span>
                            <span
                              className="who"
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "17px",
                                lineHeight: "24px",
                                fontWeight: "650",
                                letterSpacing: "-.01em",
                              }}
                            >
                              {"Magtech Solutions"}
                            </span>
                            <span
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "15.5px",
                                lineHeight: "23px",
                                color: "#b8bfca",
                              }}
                            >
                              {"Technical support specialist"}
                            </span>
                          </li>
                          <li
                            className={v.en0_4}
                            style={{ position: "absolute", left: "0px", top: "328px", width: "322px" }}
                          >
                            <span
                              className="wash"
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "-26px",
                                top: "-51px",
                                width: "340px",
                                height: "124px",
                              }}
                            />
                            <span
                              className={v.dt0_4}
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "79px",
                                top: "5px",
                                width: "12px",
                                height: "12px",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "68px",
                                fontSize: "14.5px",
                                lineHeight: "23px",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <span className="gone">{"From Feb 2024 to "}</span>
                              <span className="when" style={{ display: "block", fontWeight: "650" }}>
                                {"Dec 2024"}
                              </span>
                              <span aria-hidden="true" style={{ display: "block", color: "#b8bfca" }}>
                                {"Feb 2024"}
                              </span>
                            </span>
                            <span
                              className="who"
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "17px",
                                lineHeight: "24px",
                                fontWeight: "650",
                                letterSpacing: "-.01em",
                              }}
                            >
                              {"Kimz Enterprises"}
                            </span>
                            <span
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "15.5px",
                                lineHeight: "23px",
                                color: "#b8bfca",
                              }}
                            >
                              {"Machine learning engineer"}
                            </span>
                          </li>
                          <li
                            className={v.en0_5}
                            style={{ position: "absolute", left: "0px", top: "410px", width: "322px" }}
                          >
                            <span
                              className="wash"
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "-26px",
                                top: "-51px",
                                width: "340px",
                                height: "124px",
                              }}
                            />
                            <span
                              className={v.dt0_5}
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "79px",
                                top: "5px",
                                width: "12px",
                                height: "12px",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "68px",
                                fontSize: "14.5px",
                                lineHeight: "23px",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <span className="gone">{"From May 2024 to "}</span>
                              <span className="when" style={{ display: "block", fontWeight: "650" }}>
                                {"Aug 2024"}
                              </span>
                              <span aria-hidden="true" style={{ display: "block", color: "#b8bfca" }}>
                                {"May 2024"}
                              </span>
                            </span>
                            <span
                              className="who"
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "17px",
                                lineHeight: "24px",
                                fontWeight: "650",
                                letterSpacing: "-.01em",
                              }}
                            >
                              {"Dukatech"}
                            </span>
                            <span
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "15.5px",
                                lineHeight: "23px",
                                color: "#b8bfca",
                              }}
                            >
                              {"Frontend developer, Flutter"}
                            </span>
                          </li>
                        </ol>
                      </div>
                      <h3
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1250px",
                          margin: "0",
                          fontSize: "26px",
                          lineHeight: "31px",
                          fontWeight: "650",
                          letterSpacing: "-.02em",
                        }}
                      >
                        {"Education"}
                      </h3>
                      <div
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1300px",
                          width: "322px",
                          height: "164px",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "84px",
                            top: "11px",
                            width: "2px",
                            height: "82px",
                            background: "#474d57",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "83.5px",
                            top: "11px",
                            width: "3px",
                            height: "82px",
                            borderRadius: "2px",
                            background: "#ff2f4e",
                            boxShadow:
                              "0 0 6px rgba(255,47,78,.95), 0 0 18px 2px rgba(230,28,60,.75), 0 0 34px 5px rgba(213,28,56,.45)",
                            opacity: v.ron1,
                            clipPath: v.rail1,
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "45px",
                            top: "-29px",
                            width: "80px",
                            height: "80px",
                            borderRadius: "50%",
                            background:
                              "radial-gradient(circle, #ffffff 0 4%, #ff8b9b 8%, rgba(255,47,78,.72) 14%, rgba(230,28,60,.30) 34%, rgba(213,28,56,0) 68%)",
                            opacity: v.ton1,
                            transform: v.tip1,
                            pointerEvents: "none",
                          }}
                        />
                        <ol style={{ margin: "0", padding: "0", listStyle: "none" }}>
                          <li
                            className={v.en1_0}
                            style={{ position: "absolute", left: "0px", top: "0px", width: "322px" }}
                          >
                            <span
                              className="wash"
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "-26px",
                                top: "-51px",
                                width: "340px",
                                height: "124px",
                              }}
                            />
                            <span
                              className={v.dt1_0}
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "79px",
                                top: "5px",
                                width: "12px",
                                height: "12px",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "68px",
                                fontSize: "14.5px",
                                lineHeight: "23px",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <span className="gone">{"From 2026 to "}</span>
                              <span className="when" style={{ display: "block", fontWeight: "650" }}>
                                {"2027"}
                              </span>
                              <span aria-hidden="true" style={{ display: "block", color: "#b8bfca" }}>
                                {"2026"}
                              </span>
                            </span>
                            <span
                              className="who"
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "17px",
                                lineHeight: "24px",
                                fontWeight: "650",
                                letterSpacing: "-.01em",
                              }}
                            >
                              {"Moringa School"}
                            </span>
                            <span
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "15.5px",
                                lineHeight: "23px",
                                color: "#b8bfca",
                              }}
                            >
                              {"Software engineering"}
                            </span>
                          </li>
                          <li
                            className={v.en1_1}
                            style={{ position: "absolute", left: "0px", top: "82px", width: "322px" }}
                          >
                            <span
                              className="wash"
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "-26px",
                                top: "-51px",
                                width: "340px",
                                height: "124px",
                              }}
                            />
                            <span
                              className={v.dt1_1}
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "79px",
                                top: "5px",
                                width: "12px",
                                height: "12px",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "68px",
                                fontSize: "14.5px",
                                lineHeight: "23px",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <span className="gone">{"From Feb 2022 to "}</span>
                              <span className="when" style={{ display: "block", fontWeight: "650" }}>
                                {"Nov 2026"}
                              </span>
                              <span aria-hidden="true" style={{ display: "block", color: "#b8bfca" }}>
                                {"Feb 2022"}
                              </span>
                            </span>
                            <span
                              className="who"
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "17px",
                                lineHeight: "24px",
                                fontWeight: "650",
                                letterSpacing: "-.01em",
                              }}
                            >
                              {"Kenya Methodist University"}
                            </span>
                            <span
                              style={{
                                display: "block",
                                position: "relative",
                                marginLeft: "104px",
                                fontSize: "15.5px",
                                lineHeight: "23px",
                                color: "#b8bfca",
                              }}
                            >
                              {"Diploma in computer science"}
                            </span>
                          </li>
                        </ol>
                      </div>
                      <h3
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1484px",
                          margin: "0",
                          fontSize: "26px",
                          lineHeight: "31px",
                          fontWeight: "650",
                          letterSpacing: "-.02em",
                        }}
                      >
                        {"Certificates"}
                      </h3>
                      <ul
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "1530px",
                          width: "322px",
                          margin: "0",
                          padding: "0",
                          listStyle: "none",
                        }}
                      >
                        <li style={{ height: "62px" }}>
                          <span
                            style={{
                              display: "block",
                              fontSize: "17px",
                              lineHeight: "24px",
                              fontWeight: "650",
                              letterSpacing: "-.01em",
                            }}
                          >
                            {"Oracle Cloud Infrastructure"}
                          </span>
                          <span
                            style={{
                              display: "block",
                              fontSize: "15.5px",
                              lineHeight: "23px",
                              color: "#b8bfca",
                            }}
                          >
                            {"Certified Architect Associate, 2025"}
                          </span>
                        </li>
                        <li style={{ height: "62px" }}>
                          <span
                            style={{
                              display: "block",
                              fontSize: "17px",
                              lineHeight: "24px",
                              fontWeight: "650",
                              letterSpacing: "-.01em",
                            }}
                          >
                            {"Kubernetes and Cloud Native"}
                          </span>
                          <span
                            style={{
                              display: "block",
                              fontSize: "15.5px",
                              lineHeight: "23px",
                              color: "#b8bfca",
                            }}
                          >
                            {"KCNA, Associate"}
                          </span>
                        </li>
                        <li style={{ height: "62px" }}>
                          <span
                            style={{
                              display: "block",
                              fontSize: "17px",
                              lineHeight: "24px",
                              fontWeight: "650",
                              letterSpacing: "-.01em",
                            }}
                          >
                            {"Adobe Illustrator"}
                          </span>
                          <span
                            style={{
                              display: "block",
                              fontSize: "15.5px",
                              lineHeight: "23px",
                              color: "#b8bfca",
                            }}
                          >
                            {"Professional Certificate, 2024"}
                          </span>
                        </li>
                      </ul>
                      <h3
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "2332px",
                          margin: "0",
                          fontSize: "26px",
                          lineHeight: "31px",
                          fontWeight: "650",
                          letterSpacing: "-.02em",
                        }}
                      >
                        {"Toolkit"}
                      </h3>
                      <div
                        style={{
                          position: "absolute",
                          left: "9px",
                          top: "2386px",
                          width: "348px",
                          height: "234px",
                          background: "url(/about/keyboard-phone-board.webp) 0 0 / 100% 100% no-repeat",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "16.6px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.next.m,
                            background:
                              "url(/about/keyboard-phone-white-keys-up.webp) -16.6px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "16.6px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.next.d,
                            background:
                              "url(/about/keyboard-phone-white-keys-down.webp) -16.6px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "61.6px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.flutter.m,
                            background:
                              "url(/about/keyboard-phone-white-keys-up.webp) -61.6px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "61.6px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.flutter.d,
                            background:
                              "url(/about/keyboard-phone-white-keys-down.webp) -61.6px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "106.6px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.ts.m,
                            background:
                              "url(/about/keyboard-phone-white-keys-up.webp) -106.6px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "106.6px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.ts.d,
                            background:
                              "url(/about/keyboard-phone-white-keys-down.webp) -106.6px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "151.5px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.cpp.m,
                            background:
                              "url(/about/keyboard-phone-white-keys-up.webp) -151.5px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "151.5px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.cpp.d,
                            background:
                              "url(/about/keyboard-phone-white-keys-down.webp) -151.5px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "196.5px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.js.m,
                            background:
                              "url(/about/keyboard-phone-white-keys-up.webp) -196.5px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "196.5px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.js.d,
                            background:
                              "url(/about/keyboard-phone-white-keys-down.webp) -196.5px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "241.4px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.live.m,
                            background:
                              "url(/about/keyboard-phone-white-keys-up.webp) -241.4px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "241.4px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.live.d,
                            background:
                              "url(/about/keyboard-phone-white-keys-down.webp) -241.4px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "286.4px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.py.m,
                            background:
                              "url(/about/keyboard-phone-white-keys-up.webp) -286.4px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "286.4px",
                            top: "120.4px",
                            width: "45.0px",
                            height: "96.1px",
                            opacity: v.kb.py.d,
                            background:
                              "url(/about/keyboard-phone-white-keys-down.webp) -286.4px -120.4px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "40.0px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.git.m,
                            background:
                              "url(/about/keyboard-phone-black-keys-up.webp) -40.0px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "40.0px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.git.d,
                            background:
                              "url(/about/keyboard-phone-black-keys-down.webp) -40.0px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "85.0px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.ai.m,
                            background:
                              "url(/about/keyboard-phone-black-keys-up.webp) -85.0px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "85.0px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.ai.d,
                            background:
                              "url(/about/keyboard-phone-black-keys-down.webp) -85.0px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "174.9px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.k8s.m,
                            background:
                              "url(/about/keyboard-phone-black-keys-up.webp) -174.9px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "174.9px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.k8s.d,
                            background:
                              "url(/about/keyboard-phone-black-keys-down.webp) -174.9px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "219.9px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.pg.m,
                            background:
                              "url(/about/keyboard-phone-black-keys-up.webp) -219.9px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "219.9px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.pg.d,
                            background:
                              "url(/about/keyboard-phone-black-keys-down.webp) -219.9px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "264.8px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.oci.m,
                            background:
                              "url(/about/keyboard-phone-black-keys-up.webp) -264.8px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: "264.8px",
                            top: "63.5px",
                            width: "43.2px",
                            height: "82.1px",
                            opacity: v.kb.oci.d,
                            background:
                              "url(/about/keyboard-phone-black-keys-down.webp) -264.8px -63.5px / 348px 234px no-repeat",
                          }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            left: "13.5px",
                            top: "13.3px",
                            width: "321.0px",
                            height: "56.0px",
                            boxSizing: "border-box",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            padding: "0 16px",
                            whiteSpace: "nowrap",
                            color: "#f3f7ff",
                            pointerEvents: "none",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "Anybody, sans-serif",
                              fontWeight: "750",
                              fontSize: "19px",
                              lineHeight: "23px",
                            }}
                          >
                            {v.kn}
                          </span>
                          <span style={{ fontSize: "14.5px", lineHeight: "19px", color: "#c2cbd8" }}>
                            {v.ku}
                          </span>
                        </div>
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "16.6px",
                            top: "128.4px",
                            width: "45.0px",
                            height: "82.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "40.0px",
                            top: "71.5px",
                            width: "43.2px",
                            height: "68.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "61.6px",
                            top: "128.4px",
                            width: "45.0px",
                            height: "82.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "85.0px",
                            top: "71.5px",
                            width: "43.2px",
                            height: "68.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "106.6px",
                            top: "128.4px",
                            width: "45.0px",
                            height: "82.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "151.5px",
                            top: "128.4px",
                            width: "45.0px",
                            height: "82.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "174.9px",
                            top: "71.5px",
                            width: "43.2px",
                            height: "68.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "196.5px",
                            top: "128.4px",
                            width: "45.0px",
                            height: "82.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "219.9px",
                            top: "71.5px",
                            width: "43.2px",
                            height: "68.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "241.4px",
                            top: "128.4px",
                            width: "45.0px",
                            height: "82.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "264.8px",
                            top: "71.5px",
                            width: "43.2px",
                            height: "68.1px",
                            borderRadius: "12px",
                          }}
                        />
                        <div
                          className="key cap"
                          style={{
                            position: "absolute",
                            left: "286.4px",
                            top: "128.4px",
                            width: "45.0px",
                            height: "82.1px",
                            borderRadius: "12px",
                          }}
                        />
                      </div>
                      <h3
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "2650px",
                          margin: "0",
                          fontSize: "26px",
                          lineHeight: "31px",
                          fontWeight: "650",
                          letterSpacing: "-.02em",
                        }}
                      >
                        {"What I can do"}
                      </h3>
                      <ul
                        style={{
                          position: "absolute",
                          left: "22px",
                          top: "2698px",
                          width: "322px",
                          margin: "0",
                          padding: "0",
                          listStyle: "none",
                        }}
                      >
                        <li style={{ borderTop: "1px solid #3c414a" }}>
                          <div
                            className="key row"
                            style={{
                              width: "100%",
                              height: "66px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "center",
                              gap: "1px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span style={{ fontSize: "18px", fontWeight: "650", letterSpacing: "-.01em" }}>
                              {"Web apps"}
                            </span>
                            <span style={{ fontSize: "15px", color: "#b8bfca" }}>
                              {"Next.js, TypeScript, JavaScript"}
                            </span>
                          </div>
                        </li>
                        <li style={{ borderTop: "1px solid #3c414a" }}>
                          <div
                            className="key row"
                            style={{
                              width: "100%",
                              height: "66px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "center",
                              gap: "1px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span style={{ fontSize: "18px", fontWeight: "650", letterSpacing: "-.01em" }}>
                              {"Mobile apps"}
                            </span>
                            <span style={{ fontSize: "15px", color: "#b8bfca" }}>{"Flutter"}</span>
                          </div>
                        </li>
                        <li style={{ borderTop: "1px solid #3c414a" }}>
                          <div
                            className="key row"
                            style={{
                              width: "100%",
                              height: "66px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "center",
                              gap: "1px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span style={{ fontSize: "18px", fontWeight: "650", letterSpacing: "-.01em" }}>
                              {"Desktop apps"}
                            </span>
                            <span style={{ fontSize: "15px", color: "#b8bfca" }}>{"C++"}</span>
                          </div>
                        </li>
                        <li style={{ borderTop: "1px solid #3c414a" }}>
                          <div
                            className="key row"
                            style={{
                              width: "100%",
                              height: "66px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "center",
                              gap: "1px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span style={{ fontSize: "18px", fontWeight: "650", letterSpacing: "-.01em" }}>
                              {"Databases"}
                            </span>
                            <span style={{ fontSize: "15px", color: "#b8bfca" }}>{"PostgreSQL"}</span>
                          </div>
                        </li>
                        <li style={{ borderTop: "1px solid #3c414a" }}>
                          <div
                            className="key row"
                            style={{
                              width: "100%",
                              height: "66px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "center",
                              gap: "1px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span style={{ fontSize: "18px", fontWeight: "650", letterSpacing: "-.01em" }}>
                              {"Cloud architecture"}
                            </span>
                            <span style={{ fontSize: "15px", color: "#b8bfca" }}>
                              {"Oracle Cloud, Kubernetes, Git"}
                            </span>
                          </div>
                        </li>
                        <li style={{ borderTop: "1px solid #3c414a" }}>
                          <div
                            className="key row"
                            style={{
                              width: "100%",
                              height: "66px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "center",
                              gap: "1px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span style={{ fontSize: "18px", fontWeight: "650", letterSpacing: "-.01em" }}>
                              {"Networks and IT support"}
                            </span>
                            <span style={{ fontSize: "15px", color: "#b8bfca" }}>{"Python"}</span>
                          </div>
                        </li>
                        <li style={{ borderTop: "1px solid #3c414a" }}>
                          <div
                            className="key row"
                            style={{
                              width: "100%",
                              height: "66px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "center",
                              gap: "1px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span style={{ fontSize: "18px", fontWeight: "650", letterSpacing: "-.01em" }}>
                              {"Poster design"}
                            </span>
                            <span style={{ fontSize: "15px", color: "#b8bfca" }}>{"Illustrator"}</span>
                          </div>
                        </li>
                        <li style={{ borderTop: "1px solid #3c414a" }}>
                          <div
                            className="key row"
                            style={{
                              width: "100%",
                              height: "66px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "center",
                              gap: "1px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span style={{ fontSize: "18px", fontWeight: "650", letterSpacing: "-.01em" }}>
                              {"Mixing and mastering"}
                            </span>
                            <span style={{ fontSize: "15px", color: "#b8bfca" }}>
                              {"Ableton Live, MixPrep"}
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <svg
                    aria-hidden="true"
                    width="390"
                    height="378"
                    style={{
                      position: "absolute",
                      left: "0",
                      top: "1600px",
                      overflow: "visible",
                      pointerEvents: "none",
                    }}
                  >
                    <path d={v.sB} fill="none" stroke="#5c0715" strokeWidth="24" />
                    <path d={v.sB} fill="none" stroke="#8f0c22" strokeWidth="21" />
                    <path d={v.sB} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="10.1" />
                    <path d={v.sB} fill="none" stroke="#8f0c22" strokeWidth="8.6" />
                    <path
                      d={v.sB}
                      fill="none"
                      stroke="rgba(0,0,0,.22)"
                      strokeWidth="24"
                      strokeDasharray="10.1 9999"
                    />
                    <path
                      d={v.sB}
                      fill="none"
                      stroke="rgba(0,0,0,.30)"
                      strokeWidth="24"
                      strokeDasharray="4.8 9999"
                    />
                    <text
                      dy="4.6"
                      style={{
                        fontFamily: "Anybody, sans-serif",
                        fontWeight: "800",
                        fontSize: "12.5px",
                        letterSpacing: ".06em",
                      }}
                      fill="rgba(255,255,255,.62)"
                    >
                      <textPath href="#stB" startOffset="8">
                        {"BENNY   </>   BENNY   </>   BENNY   </>   "}
                      </textPath>
                    </text>
                  </svg>
                  {(v.about || []).map((k, index) => (
                    <Fragment key={index}>
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: k.left,
                          top: "1660px",
                          width: k.w,
                          height: "84px",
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
                          <path d={k.d} fill="none" stroke="#8f97a1" strokeWidth="1.2" />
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
                              "linear-gradient(112deg, rgba(255,255,255,0) 41%, rgba(255,255,255,.42) 47%, rgba(255,255,255,.10) 51%, rgba(255,255,255,.26) 53%, rgba(255,255,255,0) 60%) 0 0 / 420% 100% no-repeat, linear-gradient(180deg, #a3abb5 0%, #ccd3da 58%, #eef1f4 100%) 0 0 / 100% 100% no-repeat",
                            backgroundPosition: `${k.sheen}, 0 0`,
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
                            }}
                          >
                            <path d={k.d} fill="none" stroke="url(#rim)" strokeWidth="2.0" />
                          </svg>
                        </span>
                      </span>
                    </Fragment>
                  ))}
                  <svg
                    aria-hidden="true"
                    width="390"
                    height="378"
                    style={{
                      position: "absolute",
                      left: "0",
                      top: "1600px",
                      overflow: "visible",
                      pointerEvents: "none",
                    }}
                  >
                    <path d={v.sF} fill="none" stroke="#7d0a1d" strokeWidth="24" />
                    <path d={v.sF} fill="none" stroke="#c4122f" strokeWidth="21" />
                    <path d={v.sF} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="10.1" />
                    <path d={v.sF} fill="none" stroke="#c4122f" strokeWidth="8.6" />
                    <path
                      d={v.sF}
                      fill="none"
                      stroke="rgba(0,0,0,.22)"
                      strokeWidth="24"
                      strokeDasharray="10.1 9999"
                    />
                    <path
                      d={v.sF}
                      fill="none"
                      stroke="rgba(0,0,0,.30)"
                      strokeWidth="24"
                      strokeDasharray="4.8 9999"
                    />
                    <text
                      dy="4.6"
                      style={{
                        fontFamily: "Anybody, sans-serif",
                        fontWeight: "800",
                        fontSize: "12.5px",
                        letterSpacing: ".06em",
                      }}
                      fill="#ffffff"
                    >
                      <textPath href="#stF" startOffset="8">
                        {"BENNY   </>   BENNY   </>   BENNY   </>   "}
                      </textPath>
                    </text>
                  </svg>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "168px",
                      top: "1787px",
                      width: "54px",
                      height: "17px",
                      borderRadius: "9px",
                      background: "linear-gradient(180deg, #f8fafc, #8d96a2 55%, #c8cfd7)",
                      boxShadow: "0 5px 9px rgba(0,0,0,.6)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pane"
                    style={{
                      left: "34px",
                      top: "2822px",
                      width: "322px",
                      height: "56px",
                      borderRadius: "28px",
                      opacity: v.pillOn,
                      transform: v.pillAt,
                      background: "linear-gradient(140deg, #3b3f46 0%, #212429 44%, #2a2d33 100%)",
                    }}
                  />
                </>
              )}
              {v.low && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      left: "calc(var(--gx) * -1)",
                      top: "calc(var(--gy) * -1)",
                      width: "var(--vw)",
                      height: "var(--vh)",
                      overflow: "hidden",
                      background: "#0c0c0d",
                      transform: v.stageY,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: "0",
                        background:
                          "radial-gradient(330px 380px at 50% 66%, rgba(120,132,158,.34), rgba(120,132,158,0))",
                      }}
                    />
                    <div className="box ui">
                      <div
                        className="wordz"
                        style={{ position: "absolute", inset: "0", transformOrigin: "50% 40%" }}
                      >
                        {(v.work || []).map((k, index) => (
                          <Fragment key={index}>
                            <span
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: k.left,
                                top: "128px",
                                width: k.w,
                                height: "214px",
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
                                <path d={k.d} fill="none" stroke="#8f97a1" strokeWidth="1.2" />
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
                                  style={{
                                    position: "absolute",
                                    inset: "0",
                                    display: "block",
                                    overflow: "visible",
                                  }}
                                >
                                  <path d={k.d} fill="none" stroke="url(#rim)" strokeWidth="2.0" />
                                </svg>
                              </span>
                            </span>
                          </Fragment>
                        ))}
                      </div>
                      <canvas
                        className="flyL"
                        width="780"
                        height="1688"
                        style={{
                          position: "absolute",
                          inset: "0",
                          width: "100%",
                          height: "100%",
                          display: "block",
                        }}
                      />
                      <p
                        className="m-hint"
                        style={{
                          left: "20px",
                          right: "20px",
                          top: "742px",
                          textAlign: "center",
                          fontSize: "17px",
                        }}
                      >
                        {"Scroll to go in, or tap the computer"}
                      </p>
                    </div>
                  </div>
                </>
              )}
              {v.road2 && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      left: "calc(var(--gx) * -1)",
                      top: "calc(var(--gy) * -1)",
                      width: "var(--vw)",
                      height: "var(--vh)",
                      overflow: "hidden",
                      background: "#05070c",
                      transform: v.roadY,
                    }}
                  >
                    <div className="box">
                      <div className="cover posters">
                        <canvas
                          className="r-film2"
                          width="780"
                          height="1688"
                          style={{
                            position: "absolute",
                            inset: "0",
                            width: "100%",
                            height: "100%",
                            display: "block",
                          }}
                        />
                      </div>
                    </div>
                    <div className="box ui">
                      <div
                        className="r-strip"
                        style={{
                          width: "1525px",
                          height: "485px",
                          clipPath: "path('M0 0H485V485H0Z M520 0H1005V485H520Z M1040 0H1525V485H1040Z')",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            left: "0",
                            top: "0",
                            width: "0",
                            height: "0",
                            willChange: "transform",
                          }}
                        >
                          <img
                            alt=""
                            data-i="-2"
                            data-k="16"
                            data-src="/posters/tumaini-scholarship.webp"
                            style={{
                              position: "absolute",
                              left: "1560px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="-1"
                            data-k="17"
                            data-src="/posters/youth-hangout-rooted-fruitful.webp"
                            style={{
                              position: "absolute",
                              left: "1040px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="0"
                            data-k="0"
                            data-src="/posters/2025-crossover.webp"
                            style={{
                              position: "absolute",
                              left: "520px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="1"
                            data-k="1"
                            data-src="/posters/huru-a-night-of-worship.webp"
                            style={{
                              position: "absolute",
                              left: "0px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="2"
                            data-k="2"
                            data-src="/posters/karibu-april.webp"
                            style={{
                              position: "absolute",
                              left: "-520px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="3"
                            data-k="3"
                            data-src="/posters/plug-in-2025.webp"
                            style={{
                              position: "absolute",
                              left: "-1040px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="4"
                            data-k="4"
                            data-src="/posters/a-fresh-start.webp"
                            style={{
                              position: "absolute",
                              left: "-1560px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="5"
                            data-k="5"
                            data-src="/posters/mcc-exhibition.webp"
                            style={{
                              position: "absolute",
                              left: "-2080px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="6"
                            data-k="6"
                            data-src="/posters/child-dedication.webp"
                            style={{
                              position: "absolute",
                              left: "-2600px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="7"
                            data-k="7"
                            data-src="/posters/baptism.webp"
                            style={{
                              position: "absolute",
                              left: "-3120px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="8"
                            data-k="8"
                            data-src="/posters/monthly-prayer-fasting.webp"
                            style={{
                              position: "absolute",
                              left: "-3640px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="9"
                            data-k="9"
                            data-src="/posters/youth-hangout-form-in-christ.webp"
                            style={{
                              position: "absolute",
                              left: "-4160px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="10"
                            data-k="10"
                            data-src="/posters/wednesday-prayers.webp"
                            style={{
                              position: "absolute",
                              left: "-4680px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="11"
                            data-k="11"
                            data-src="/posters/service-host-training.webp"
                            style={{
                              position: "absolute",
                              left: "-5200px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="12"
                            data-k="12"
                            data-src="/posters/easter-with-100-families.webp"
                            style={{
                              position: "absolute",
                              left: "-5720px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="13"
                            data-k="13"
                            data-src="/posters/welcome-to-church.webp"
                            style={{
                              position: "absolute",
                              left: "-6240px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="14"
                            data-k="14"
                            data-src="/posters/midweek-manna.webp"
                            style={{
                              position: "absolute",
                              left: "-6760px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="15"
                            data-k="15"
                            data-src="/posters/mcc-kids-vacation-bible-school.webp"
                            style={{
                              position: "absolute",
                              left: "-7280px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="16"
                            data-k="16"
                            data-src="/posters/tumaini-scholarship.webp"
                            style={{
                              position: "absolute",
                              left: "-7800px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="17"
                            data-k="17"
                            data-src="/posters/youth-hangout-rooted-fruitful.webp"
                            style={{
                              position: "absolute",
                              left: "-8320px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="18"
                            data-k="0"
                            data-src="/posters/2025-crossover.webp"
                            style={{
                              position: "absolute",
                              left: "-8840px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                          <img
                            alt=""
                            data-i="19"
                            data-k="1"
                            data-src="/posters/huru-a-night-of-worship.webp"
                            style={{
                              position: "absolute",
                              left: "-9360px",
                              top: "0",
                              width: "485px",
                              height: "485px",
                              visibility: "hidden",
                            }}
                          />
                        </div>
                        <span
                          style={{
                            position: "absolute",
                            left: "0",
                            top: "-40px",
                            width: "300px",
                            height: "565px",
                            background:
                              "linear-gradient(100deg, rgba(255,255,255,0) 8%, rgba(255,255,255,.13) 38%, rgba(255,255,255,.13) 52%, rgba(255,255,255,0) 90%)",
                          }}
                        />
                      </div>
                      <div className="r-led" style={{ width: "1525px", height: "52px" }}>
                        <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0" }}>
                          <span
                            style={{
                              position: "absolute",
                              left: "1542px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -832px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "1022px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -884px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "502px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 0px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-18px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -52px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-538px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -104px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-1058px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -156px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-1578px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -208px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-2098px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -260px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-2618px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -312px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-3138px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -364px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-3658px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -416px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-4178px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -468px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-4698px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -520px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-5218px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -572px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-5738px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -624px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-6258px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -676px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-6778px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -728px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-7298px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -780px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-7818px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -832px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-8338px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -884px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-8858px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 0px / 520px auto no-repeat",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              left: "-9378px",
                              top: "0",
                              width: "520px",
                              height: "52px",
                              background: "url(/posters/route-names.webp) 0 -52px / 520px auto no-repeat",
                            }}
                          />
                        </div>
                      </div>
                      <div className="r-back" style={{ width: "485px", height: "485px" }}>
                        <img
                          alt=""
                          data-src="/posters/mission-momentum-africa.webp"
                          style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
                        />
                      </div>
                      <p
                        className="r-hint"
                        style={{
                          left: "24px",
                          right: "24px",
                          top: "742px",
                          textAlign: "center",
                          fontSize: "17px",
                        }}
                      >
                        {"Tap a poster to open it."}
                        <br />
                        {"Tap the front and it hoots."}
                      </p>
                    </div>
                  </div>
                </>
              )}
              {v.hall2 && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      left: "calc(var(--gx) * -1)",
                      top: "calc(var(--gy) * -1)",
                      width: "var(--vw)",
                      height: "var(--vh)",
                      overflow: "hidden",
                      background: "#05070c",
                      transform: v.hallY,
                    }}
                  >
                    <div className="box">
                      <div className="cover music">
                        <canvas
                          className="p-film2"
                          width="780"
                          height="1688"
                          style={{
                            position: "absolute",
                            inset: "0",
                            width: "100%",
                            height: "100%",
                            display: "block",
                          }}
                        />
                      </div>
                    </div>
                    <div className="box ui">
                      <div className="p-line" style={{ left: "24px", right: "24px", top: "668px" }}>
                        <p
                          style={{
                            margin: "0",
                            fontWeight: "600",
                            fontSize: "22px",
                            lineHeight: "29px",
                            letterSpacing: "-.01em",
                            color: "#f1f3f6",
                            textWrap: "balance",
                          }}
                        >
                          {"Gospel piano taught me timing, space and when to leave something out."}
                        </p>
                        <p
                          style={{
                            margin: "10px 0 0",
                            fontWeight: "600",
                            fontSize: "17px",
                            lineHeight: "24px",
                            color: "#b9c0ca",
                          }}
                        >
                          {"Scroll to sit down and play"}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <span
          style={{
            position: "absolute",
            inset: "0",
            borderRadius: "50%",
            background: "#fff",
            opacity: v.lensFill,
          }}
        />
        <span className="shine" />
      </div>
    </div>
  );
}
