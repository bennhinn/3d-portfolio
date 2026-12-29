import { Fragment } from "react";

export default function About({ v }) {
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: "64px",
          top: "2206px",
          width: "1312px",
          height: "1763px",
          clipPath: v.pan,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            borderRadius: "44px",
            overflow: "hidden",
            background: "linear-gradient(168deg, #30343b 0%, #1d1f24 30%, #191b1f 66%, #24272d 100%)",
          }}
        >
          {(v.acts || []).map((o, index) => (
            <Fragment key={index}>
              <span
                style={{
                  position: "absolute",
                  left: "-64px",
                  top: "-2206px",
                  width: o.size,
                  height: o.size,
                  transform: o.at,
                  filter: "blur(13px)",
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
              borderRadius: "44px",
              boxShadow:
                "inset 0 1.5px 1px rgba(255,255,255,.34), inset 0 0 0 1px rgba(255,255,255,.10), inset 0 -1px 1px rgba(255,255,255,.12)",
            }}
          />
        </div>
        <div className="me" style={{ position: "absolute", inset: "0" }}>
          <div style={{ position: "absolute", left: "64px", top: "62px", width: "600px" }}>
            <p
              style={{
                margin: "0",
                fontSize: "34px",
                lineHeight: "42px",
                fontWeight: "600",
                letterSpacing: "-.022em",
                whiteSpace: "nowrap",
                color: "#949ca8",
              }}
            >
              <span style={{ display: "block" }}>{"“Why does it have to work this way,"}</span>{" "}
              <span style={{ display: "block" }}>{"and how could we make it better?”"}</span>
            </p>
            <div
              aria-hidden="true"
              style={{
                margin: "0",
                fontSize: "34px",
                lineHeight: "42px",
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
                {"“Why does it have to work this way,"}
              </span>
              <span style={{ display: "block", WebkitMaskImage: v.li1, maskImage: v.li1 }}>
                {"and how could we make it better?”"}
              </span>
            </div>
          </div>
          <div style={{ position: "absolute", left: "64px", top: "176px", width: "600px" }}>
            <p
              style={{
                margin: "0",
                fontSize: "20px",
                lineHeight: "32px",
                fontWeight: "500",
                letterSpacing: "-0.005em",
                whiteSpace: "nowrap",
                color: "#949ca8",
              }}
            >
              <span style={{ display: "block" }}>
                {"I’m a software developer in Nairobi. I ask that question every"}
              </span>{" "}
              <span style={{ display: "block" }}>
                {"time I meet a slow portal or a service nobody can rely on."}
              </span>{" "}
              <span style={{ display: "block" }}>
                {"I want to build "}
                <span onPointerEnter={v.onCode} onPointerLeave={v.out}>
                  {"systems"}
                </span>
                {" people can depend on, even on the"}
              </span>{" "}
              <span style={{ display: "block" }}>
                {"busiest days, especially in hospitals and public services."}
              </span>
            </p>
            <div
              aria-hidden="true"
              style={{
                margin: "0",
                fontSize: "20px",
                lineHeight: "32px",
                fontWeight: "500",
                letterSpacing: "-0.005em",
                whiteSpace: "nowrap",
                position: "absolute",
                inset: "0",
                color: "#f6f7f9",
                pointerEvents: "none",
              }}
            >
              <span style={{ display: "block", WebkitMaskImage: v.li2, maskImage: v.li2 }}>
                {"I’m a software developer in Nairobi. I ask that question every"}
              </span>
              <span style={{ display: "block", WebkitMaskImage: v.li3, maskImage: v.li3 }}>
                {"time I meet a slow portal or a service nobody can rely on."}
              </span>
              <span style={{ display: "block", WebkitMaskImage: v.li4, maskImage: v.li4 }}>
                {"I want to build systems people can depend on, even on the"}
              </span>
              <span style={{ display: "block", WebkitMaskImage: v.li5, maskImage: v.li5 }}>
                {"busiest days, especially in hospitals and public services."}
              </span>
            </div>
          </div>
          <div style={{ position: "absolute", left: "64px", top: "322px", width: "600px" }}>
            <p
              style={{
                margin: "0",
                fontSize: "20px",
                lineHeight: "32px",
                fontWeight: "500",
                letterSpacing: "-0.005em",
                whiteSpace: "nowrap",
                color: "#949ca8",
              }}
            >
              <span style={{ display: "block" }}>
                {"I also play "}
                <span onPointerEnter={v.onKeys} onPointerLeave={v.out}>
                  {"piano"}
                </span>
                {", "}
                <span onPointerEnter={v.onCans} onPointerLeave={v.out}>
                  {"mix music"}
                </span>
                {" and "}
                <span onPointerEnter={v.onPost} onPointerLeave={v.out}>
                  {"design posters"}
                </span>
                {". Music taught"}
              </span>{" "}
              <span style={{ display: "block" }}>
                {"me detail and harmony. Design reminds me of the person on the"}
              </span>{" "}
              <span style={{ display: "block" }}>{"other side of the screen."}</span>
            </p>
            <div
              aria-hidden="true"
              style={{
                margin: "0",
                fontSize: "20px",
                lineHeight: "32px",
                fontWeight: "500",
                letterSpacing: "-0.005em",
                whiteSpace: "nowrap",
                position: "absolute",
                inset: "0",
                color: "#f6f7f9",
                pointerEvents: "none",
              }}
            >
              <span style={{ display: "block", WebkitMaskImage: v.li6, maskImage: v.li6 }}>
                {"I also play piano, mix music and design posters. Music taught"}
              </span>
              <span style={{ display: "block", WebkitMaskImage: v.li7, maskImage: v.li7 }}>
                {"me detail and harmony. Design reminds me of the person on the"}
              </span>
              <span style={{ display: "block", WebkitMaskImage: v.li8, maskImage: v.li8 }}>
                {"other side of the screen."}
              </span>
            </div>
          </div>
          <h3
            style={{
              position: "absolute",
              left: "64px",
              top: "472px",
              margin: "0",
              fontSize: "30px",
              lineHeight: "36px",
              fontWeight: "650",
              letterSpacing: "-.02em",
            }}
          >
            {"Let’s connect"}
          </h3>
          <div
            style={{
              position: "absolute",
              left: "272px",
              top: "527px",
              width: "470px",
              height: "60px",
              display: "flex",
              gap: "30px",
              fontSize: "18px",
            }}
          >
            <a
              href="https://github.com/bennhinn"
              target="_blank"
              rel="noreferrer"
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
            </a>
            <a
              href="https://www.linkedin.com/in/bennhinn-mwangi-512776334"
              target="_blank"
              rel="noreferrer"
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
            </a>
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
              left: "64px",
              top: "652px",
              width: "1184px",
              height: "1px",
              background: "#3c414a",
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "64px",
              top: "1262px",
              width: "1184px",
              height: "1px",
              background: "#3c414a",
            }}
          />
          <h3
            style={{
              position: "absolute",
              left: "700px",
              top: "694px",
              margin: "0",
              fontSize: "30px",
              lineHeight: "36px",
              fontWeight: "650",
              letterSpacing: "-.02em",
            }}
          >
            {"Career"}
          </h3>
          <div style={{ position: "absolute", left: "700px", top: "752px", width: "548px", height: "468px" }}>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "108px",
                top: "11px",
                width: "2px",
                height: "390px",
                background: "#474d57",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "107.5px",
                top: "11px",
                width: "3px",
                height: "390px",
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
                left: "69px",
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
                style={{ position: "absolute", left: "0px", top: "0px", width: "548px" }}
              >
                <span
                  className="wash"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2px",
                    top: "-51px",
                    width: "460px",
                    height: "124px",
                  }}
                />
                <span
                  className={v.dt0_0}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "103px", top: "5px", width: "12px", height: "12px" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0px",
                    top: "0px",
                    width: "88px",
                    fontSize: "16.5px",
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
                    marginLeft: "136px",
                    fontSize: "20px",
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
                    marginLeft: "136px",
                    fontSize: "17px",
                    lineHeight: "23px",
                    color: "#b8bfca",
                  }}
                >
                  {"Graphic designer"}
                </span>
              </li>
              <li
                className={v.en0_1}
                style={{ position: "absolute", left: "0px", top: "78px", width: "548px" }}
              >
                <span
                  className="wash"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2px",
                    top: "-51px",
                    width: "460px",
                    height: "124px",
                  }}
                />
                <span
                  className={v.dt0_1}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "103px", top: "5px", width: "12px", height: "12px" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0px",
                    top: "0px",
                    width: "88px",
                    fontSize: "16.5px",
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
                    marginLeft: "136px",
                    fontSize: "20px",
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
                    marginLeft: "136px",
                    fontSize: "17px",
                    lineHeight: "23px",
                    color: "#b8bfca",
                  }}
                >
                  {"Church sound, Ableton Live"}
                </span>
              </li>
              <li
                className={v.en0_2}
                style={{ position: "absolute", left: "0px", top: "156px", width: "548px" }}
              >
                <span
                  className="wash"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2px",
                    top: "-51px",
                    width: "460px",
                    height: "124px",
                  }}
                />
                <span
                  className={v.dt0_2}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "103px", top: "5px", width: "12px", height: "12px" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0px",
                    top: "0px",
                    width: "88px",
                    fontSize: "16.5px",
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
                    marginLeft: "136px",
                    fontSize: "20px",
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
                    marginLeft: "136px",
                    fontSize: "17px",
                    lineHeight: "23px",
                    color: "#b8bfca",
                  }}
                >
                  {"Intern, small taxpayers department"}
                </span>
              </li>
              <li
                className={v.en0_3}
                style={{ position: "absolute", left: "0px", top: "234px", width: "548px" }}
              >
                <span
                  className="wash"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2px",
                    top: "-51px",
                    width: "460px",
                    height: "124px",
                  }}
                />
                <span
                  className={v.dt0_3}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "103px", top: "5px", width: "12px", height: "12px" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0px",
                    top: "0px",
                    width: "88px",
                    fontSize: "16.5px",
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
                    marginLeft: "136px",
                    fontSize: "20px",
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
                    marginLeft: "136px",
                    fontSize: "17px",
                    lineHeight: "23px",
                    color: "#b8bfca",
                  }}
                >
                  {"Technical support specialist"}
                </span>
              </li>
              <li
                className={v.en0_4}
                style={{ position: "absolute", left: "0px", top: "312px", width: "548px" }}
              >
                <span
                  className="wash"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2px",
                    top: "-51px",
                    width: "460px",
                    height: "124px",
                  }}
                />
                <span
                  className={v.dt0_4}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "103px", top: "5px", width: "12px", height: "12px" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0px",
                    top: "0px",
                    width: "88px",
                    fontSize: "16.5px",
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
                    marginLeft: "136px",
                    fontSize: "20px",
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
                    marginLeft: "136px",
                    fontSize: "17px",
                    lineHeight: "23px",
                    color: "#b8bfca",
                  }}
                >
                  {"Machine learning engineer"}
                </span>
              </li>
              <li
                className={v.en0_5}
                style={{ position: "absolute", left: "0px", top: "390px", width: "548px" }}
              >
                <span
                  className="wash"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2px",
                    top: "-51px",
                    width: "460px",
                    height: "124px",
                  }}
                />
                <span
                  className={v.dt0_5}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "103px", top: "5px", width: "12px", height: "12px" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0px",
                    top: "0px",
                    width: "88px",
                    fontSize: "16.5px",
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
                    marginLeft: "136px",
                    fontSize: "20px",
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
                    marginLeft: "136px",
                    fontSize: "17px",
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
              left: "64px",
              top: "694px",
              margin: "0",
              fontSize: "30px",
              lineHeight: "36px",
              fontWeight: "650",
              letterSpacing: "-.02em",
            }}
          >
            {"Education"}
          </h3>
          <div style={{ position: "absolute", left: "64px", top: "752px", width: "560px", height: "156px" }}>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "108px",
                top: "11px",
                width: "2px",
                height: "78px",
                background: "#474d57",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "107.5px",
                top: "11px",
                width: "3px",
                height: "78px",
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
                left: "69px",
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
                style={{ position: "absolute", left: "0px", top: "0px", width: "560px" }}
              >
                <span
                  className="wash"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2px",
                    top: "-51px",
                    width: "460px",
                    height: "124px",
                  }}
                />
                <span
                  className={v.dt1_0}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "103px", top: "5px", width: "12px", height: "12px" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0px",
                    top: "0px",
                    width: "88px",
                    fontSize: "16.5px",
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
                    marginLeft: "136px",
                    fontSize: "20px",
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
                    marginLeft: "136px",
                    fontSize: "17px",
                    lineHeight: "23px",
                    color: "#b8bfca",
                  }}
                >
                  {"Software engineering"}
                </span>
              </li>
              <li
                className={v.en1_1}
                style={{ position: "absolute", left: "0px", top: "78px", width: "560px" }}
              >
                <span
                  className="wash"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2px",
                    top: "-51px",
                    width: "460px",
                    height: "124px",
                  }}
                />
                <span
                  className={v.dt1_1}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "103px", top: "5px", width: "12px", height: "12px" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0px",
                    top: "0px",
                    width: "88px",
                    fontSize: "16.5px",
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
                    marginLeft: "136px",
                    fontSize: "20px",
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
                    marginLeft: "136px",
                    fontSize: "17px",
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
              left: "64px",
              top: "934px",
              margin: "0",
              fontSize: "30px",
              lineHeight: "36px",
              fontWeight: "650",
              letterSpacing: "-.02em",
            }}
          >
            {"Certificates"}
          </h3>
          <ul
            style={{
              position: "absolute",
              left: "64px",
              top: "988px",
              width: "560px",
              margin: "0",
              padding: "0",
              listStyle: "none",
            }}
          >
            <li style={{ height: "66px" }}>
              <span
                style={{
                  display: "block",
                  fontSize: "20px",
                  lineHeight: "24px",
                  fontWeight: "650",
                  letterSpacing: "-.01em",
                }}
              >
                {"Oracle Cloud Infrastructure"}
              </span>
              <span style={{ display: "block", fontSize: "17px", lineHeight: "23px", color: "#b8bfca" }}>
                {"Certified Architect Associate, 2025"}
              </span>
            </li>
            <li style={{ height: "66px" }}>
              <span
                style={{
                  display: "block",
                  fontSize: "20px",
                  lineHeight: "24px",
                  fontWeight: "650",
                  letterSpacing: "-.01em",
                }}
              >
                {"Kubernetes and Cloud Native"}
              </span>
              <span style={{ display: "block", fontSize: "17px", lineHeight: "23px", color: "#b8bfca" }}>
                {"KCNA, Associate"}
              </span>
            </li>
            <li style={{ height: "66px" }}>
              <span
                style={{
                  display: "block",
                  fontSize: "20px",
                  lineHeight: "24px",
                  fontWeight: "650",
                  letterSpacing: "-.01em",
                }}
              >
                {"Adobe Illustrator"}
              </span>
              <span style={{ display: "block", fontSize: "17px", lineHeight: "23px", color: "#b8bfca" }}>
                {"Professional Certificate, 2024"}
              </span>
            </li>
          </ul>
          <h3
            style={{
              position: "absolute",
              left: "64px",
              top: "1304px",
              margin: "0",
              fontSize: "30px",
              lineHeight: "36px",
              fontWeight: "650",
              letterSpacing: "-.02em",
            }}
          >
            {"Toolkit"}
          </h3>
          <div
            role="group"
            aria-label="Tools I use, on a keyboard"
            style={{
              position: "absolute",
              left: "62px",
              top: "1362px",
              width: "640px",
              height: "339px",
              background: "url(/about/keyboard-board.webp) 0 0 / 100% 100% no-repeat",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "30.6px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.next.m,
                background:
                  "url(/about/keyboard-white-keys-up.webp) -30.6px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "30.6px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.next.d,
                background:
                  "url(/about/keyboard-white-keys-down.webp) -30.6px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "113.3px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.flutter.m,
                background:
                  "url(/about/keyboard-white-keys-up.webp) -113.3px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "113.3px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.flutter.d,
                background:
                  "url(/about/keyboard-white-keys-down.webp) -113.3px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "196.0px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.ts.m,
                background:
                  "url(/about/keyboard-white-keys-up.webp) -196.0px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "196.0px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.ts.d,
                background:
                  "url(/about/keyboard-white-keys-down.webp) -196.0px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "278.7px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.cpp.m,
                background:
                  "url(/about/keyboard-white-keys-up.webp) -278.7px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "278.7px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.cpp.d,
                background:
                  "url(/about/keyboard-white-keys-down.webp) -278.7px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "361.3px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.js.m,
                background:
                  "url(/about/keyboard-white-keys-up.webp) -361.3px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "361.3px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.js.d,
                background:
                  "url(/about/keyboard-white-keys-down.webp) -361.3px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "444.0px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.live.m,
                background:
                  "url(/about/keyboard-white-keys-up.webp) -444.0px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "444.0px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.live.d,
                background:
                  "url(/about/keyboard-white-keys-down.webp) -444.0px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "526.7px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.py.m,
                background:
                  "url(/about/keyboard-white-keys-up.webp) -526.7px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "526.7px",
                top: "165.6px",
                width: "82.7px",
                height: "136.1px",
                opacity: v.kb.py.d,
                background:
                  "url(/about/keyboard-white-keys-down.webp) -526.7px -165.6px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "73.6px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.git.m,
                background: "url(/about/keyboard-black-keys-up.webp) -73.6px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "73.6px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.git.d,
                background:
                  "url(/about/keyboard-black-keys-down.webp) -73.6px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "156.3px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.ai.m,
                background:
                  "url(/about/keyboard-black-keys-up.webp) -156.3px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "156.3px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.ai.d,
                background:
                  "url(/about/keyboard-black-keys-down.webp) -156.3px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "321.7px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.k8s.m,
                background:
                  "url(/about/keyboard-black-keys-up.webp) -321.7px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "321.7px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.k8s.d,
                background:
                  "url(/about/keyboard-black-keys-down.webp) -321.7px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "404.3px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.pg.m,
                background:
                  "url(/about/keyboard-black-keys-up.webp) -404.3px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "404.3px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.pg.d,
                background:
                  "url(/about/keyboard-black-keys-down.webp) -404.3px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "487.0px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.oci.m,
                background:
                  "url(/about/keyboard-black-keys-up.webp) -487.0px -86.8px / 640px 339px no-repeat",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "487.0px",
                top: "86.8px",
                width: "79.4px",
                height: "114.6px",
                opacity: v.kb.oci.d,
                background:
                  "url(/about/keyboard-black-keys-down.webp) -487.0px -86.8px / 640px 339px no-repeat",
              }}
            />
            <div
              role="status"
              style={{
                position: "absolute",
                left: "24.8px",
                top: "24.4px",
                width: "590.4px",
                height: "67.2px",
                boxSizing: "border-box",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 24px",
                whiteSpace: "nowrap",
                color: "#f3f7ff",
                pointerEvents: "none",
              }}
            >
              <span style={{ fontFamily: "Anybody, sans-serif", fontWeight: "750", fontSize: "25px" }}>
                {v.kn}
              </span>
              <span style={{ fontSize: "18px", fontWeight: "500", color: "#c2cbd8" }}>{v.ku}</span>
            </div>
            <button
              type="button"
              className="key cap"
              aria-label="Next.js. Seatly and a hospital system"
              onPointerDown={v.hk.next.dn}
              onPointerUp={v.hk.next.up}
              onPointerEnter={v.hk.next.en}
              onFocus={v.hk.next.fo}
              onClick={v.hk.next.ck}
              style={{
                position: "absolute",
                left: "30.6px",
                top: "174.6px",
                width: "82.7px",
                height: "121.1px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="Git. Every project, solo or in a team"
              onPointerDown={v.hk.git.dn}
              onPointerUp={v.hk.git.up}
              onPointerEnter={v.hk.git.en}
              onFocus={v.hk.git.fo}
              onClick={v.hk.git.ck}
              style={{
                position: "absolute",
                left: "73.6px",
                top: "95.8px",
                width: "79.4px",
                height: "99.6px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="Flutter. The ShopOkoa app, at Dukatech"
              onPointerDown={v.hk.flutter.dn}
              onPointerUp={v.hk.flutter.up}
              onPointerEnter={v.hk.flutter.en}
              onFocus={v.hk.flutter.fo}
              onClick={v.hk.flutter.ck}
              style={{
                position: "absolute",
                left: "113.3px",
                top: "174.6px",
                width: "82.7px",
                height: "121.1px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="Illustrator. Posters for churches and events"
              onPointerDown={v.hk.ai.dn}
              onPointerUp={v.hk.ai.up}
              onPointerEnter={v.hk.ai.en}
              onFocus={v.hk.ai.fo}
              onClick={v.hk.ai.ck}
              style={{
                position: "absolute",
                left: "156.3px",
                top: "95.8px",
                width: "79.4px",
                height: "99.6px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="TypeScript. Seatly, front to back"
              onPointerDown={v.hk.ts.dn}
              onPointerUp={v.hk.ts.up}
              onPointerEnter={v.hk.ts.en}
              onFocus={v.hk.ts.fo}
              onClick={v.hk.ts.ck}
              style={{
                position: "absolute",
                left: "196.0px",
                top: "174.6px",
                width: "82.7px",
                height: "121.1px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="C++. MixPrep, my desktop app for mixing"
              onPointerDown={v.hk.cpp.dn}
              onPointerUp={v.hk.cpp.up}
              onPointerEnter={v.hk.cpp.en}
              onFocus={v.hk.cpp.fo}
              onClick={v.hk.cpp.ck}
              style={{
                position: "absolute",
                left: "278.7px",
                top: "174.6px",
                width: "82.7px",
                height: "121.1px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="Kubernetes. KCNA certified"
              onPointerDown={v.hk.k8s.dn}
              onPointerUp={v.hk.k8s.up}
              onPointerEnter={v.hk.k8s.en}
              onFocus={v.hk.k8s.fo}
              onClick={v.hk.k8s.ck}
              style={{
                position: "absolute",
                left: "321.7px",
                top: "95.8px",
                width: "79.4px",
                height: "99.6px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="JavaScript. My TV, radio for Samsung TVs"
              onPointerDown={v.hk.js.dn}
              onPointerUp={v.hk.js.up}
              onPointerEnter={v.hk.js.en}
              onFocus={v.hk.js.fo}
              onClick={v.hk.js.ck}
              style={{
                position: "absolute",
                left: "361.3px",
                top: "174.6px",
                width: "82.7px",
                height: "121.1px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="PostgreSQL. Seats and tickets in Seatly"
              onPointerDown={v.hk.pg.dn}
              onPointerUp={v.hk.pg.up}
              onPointerEnter={v.hk.pg.en}
              onFocus={v.hk.pg.fo}
              onClick={v.hk.pg.ck}
              style={{
                position: "absolute",
                left: "404.3px",
                top: "95.8px",
                width: "79.4px",
                height: "99.6px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="Ableton Live. Sound at Grace Community"
              onPointerDown={v.hk.live.dn}
              onPointerUp={v.hk.live.up}
              onPointerEnter={v.hk.live.en}
              onFocus={v.hk.live.fo}
              onClick={v.hk.live.ck}
              style={{
                position: "absolute",
                left: "444.0px",
                top: "174.6px",
                width: "82.7px",
                height: "121.1px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="Oracle Cloud. Certified Architect Associate"
              onPointerDown={v.hk.oci.dn}
              onPointerUp={v.hk.oci.up}
              onPointerEnter={v.hk.oci.en}
              onFocus={v.hk.oci.fo}
              onClick={v.hk.oci.ck}
              style={{
                position: "absolute",
                left: "487.0px",
                top: "95.8px",
                width: "79.4px",
                height: "99.6px",
                borderRadius: "12px",
              }}
            />
            <button
              type="button"
              className="key cap"
              aria-label="Python. A network switch simulator"
              onPointerDown={v.hk.py.dn}
              onPointerUp={v.hk.py.up}
              onPointerEnter={v.hk.py.en}
              onFocus={v.hk.py.fo}
              onClick={v.hk.py.ck}
              style={{
                position: "absolute",
                left: "526.7px",
                top: "174.6px",
                width: "82.7px",
                height: "121.1px",
                borderRadius: "12px",
              }}
            />
          </div>
          <h3
            style={{
              position: "absolute",
              left: "764px",
              top: "1304px",
              margin: "0",
              fontSize: "30px",
              lineHeight: "36px",
              fontWeight: "650",
              letterSpacing: "-.02em",
            }}
          >
            {"What I can do"}
          </h3>
          <ul
            style={{
              position: "absolute",
              left: "764px",
              top: "1360px",
              width: "484px",
              margin: "0",
              padding: "0",
              listStyle: "none",
            }}
          >
            <li style={{ borderTop: "1px solid #3c414a" }}>
              <button
                type="button"
                className="key row"
                onPointerEnter={v.hc.c0.en}
                onPointerLeave={v.hc.c0.lv}
                onFocus={v.hc.c0.en}
                onBlur={v.hc.c0.lv}
                onClick={v.hc.c0.ck}
                style={{
                  width: "100%",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "650", letterSpacing: "-.01em" }}>
                  {"Web apps"}
                </span>
                <span style={{ fontSize: "17px", color: "#b8bfca" }}>
                  {"Next.js, TypeScript, JavaScript"}
                </span>
              </button>
            </li>
            <li style={{ borderTop: "1px solid #3c414a" }}>
              <button
                type="button"
                className="key row"
                onPointerEnter={v.hc.c1.en}
                onPointerLeave={v.hc.c1.lv}
                onFocus={v.hc.c1.en}
                onBlur={v.hc.c1.lv}
                onClick={v.hc.c1.ck}
                style={{
                  width: "100%",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "650", letterSpacing: "-.01em" }}>
                  {"Mobile apps"}
                </span>
                <span style={{ fontSize: "17px", color: "#b8bfca" }}>{"Flutter"}</span>
              </button>
            </li>
            <li style={{ borderTop: "1px solid #3c414a" }}>
              <button
                type="button"
                className="key row"
                onPointerEnter={v.hc.c2.en}
                onPointerLeave={v.hc.c2.lv}
                onFocus={v.hc.c2.en}
                onBlur={v.hc.c2.lv}
                onClick={v.hc.c2.ck}
                style={{
                  width: "100%",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "650", letterSpacing: "-.01em" }}>
                  {"Desktop apps"}
                </span>
                <span style={{ fontSize: "17px", color: "#b8bfca" }}>{"C++"}</span>
              </button>
            </li>
            <li style={{ borderTop: "1px solid #3c414a" }}>
              <button
                type="button"
                className="key row"
                onPointerEnter={v.hc.c3.en}
                onPointerLeave={v.hc.c3.lv}
                onFocus={v.hc.c3.en}
                onBlur={v.hc.c3.lv}
                onClick={v.hc.c3.ck}
                style={{
                  width: "100%",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "650", letterSpacing: "-.01em" }}>
                  {"Databases"}
                </span>
                <span style={{ fontSize: "17px", color: "#b8bfca" }}>{"PostgreSQL"}</span>
              </button>
            </li>
            <li style={{ borderTop: "1px solid #3c414a" }}>
              <button
                type="button"
                className="key row"
                onPointerEnter={v.hc.c4.en}
                onPointerLeave={v.hc.c4.lv}
                onFocus={v.hc.c4.en}
                onBlur={v.hc.c4.lv}
                onClick={v.hc.c4.ck}
                style={{
                  width: "100%",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "650", letterSpacing: "-.01em" }}>
                  {"Cloud architecture"}
                </span>
                <span style={{ fontSize: "17px", color: "#b8bfca" }}>{"Oracle Cloud, Kubernetes, Git"}</span>
              </button>
            </li>
            <li style={{ borderTop: "1px solid #3c414a" }}>
              <button
                type="button"
                className="key row"
                onPointerEnter={v.hc.c5.en}
                onPointerLeave={v.hc.c5.lv}
                onFocus={v.hc.c5.en}
                onBlur={v.hc.c5.lv}
                onClick={v.hc.c5.ck}
                style={{
                  width: "100%",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "650", letterSpacing: "-.01em" }}>
                  {"Networks and IT support"}
                </span>
                <span style={{ fontSize: "17px", color: "#b8bfca" }}>{"Python"}</span>
              </button>
            </li>
            <li style={{ borderTop: "1px solid #3c414a" }}>
              <button
                type="button"
                className="key row"
                onPointerEnter={v.hc.c6.en}
                onPointerLeave={v.hc.c6.lv}
                onFocus={v.hc.c6.en}
                onBlur={v.hc.c6.lv}
                onClick={v.hc.c6.ck}
                style={{
                  width: "100%",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "650", letterSpacing: "-.01em" }}>
                  {"Poster design"}
                </span>
                <span style={{ fontSize: "17px", color: "#b8bfca" }}>{"Illustrator"}</span>
              </button>
            </li>
            <li style={{ borderTop: "1px solid #3c414a" }}>
              <button
                type="button"
                className="key row"
                onPointerEnter={v.hc.c7.en}
                onPointerLeave={v.hc.c7.lv}
                onFocus={v.hc.c7.en}
                onBlur={v.hc.c7.lv}
                onClick={v.hc.c7.ck}
                style={{
                  width: "100%",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "650", letterSpacing: "-.01em" }}>
                  {"Mixing and mastering"}
                </span>
                <span style={{ fontSize: "17px", color: "#b8bfca" }}>{"Ableton Live, MixPrep"}</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
      <svg
        aria-hidden="true"
        width="1440"
        height="474"
        style={{ position: "absolute", left: "0", top: "1920px", overflow: "visible", pointerEvents: "none" }}
      >
        <path d={v.sB} fill="none" stroke="#5c0715" strokeWidth="30" />
        <path d={v.sB} fill="none" stroke="#8f0c22" strokeWidth="27" />
        <path d={v.sB} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="12.6" />
        <path id="stB" d={v.sB} fill="none" stroke="#8f0c22" strokeWidth="10.8" />
        <path d={v.sB} fill="none" stroke="rgba(0,0,0,.22)" strokeWidth="30" strokeDasharray="12.6 9999" />
        <path d={v.sB} fill="none" stroke="rgba(0,0,0,.30)" strokeWidth="30" strokeDasharray="6.0 9999" />
        <text
          dy="5.7"
          style={{
            fontFamily: "Anybody, sans-serif",
            fontWeight: "800",
            fontSize: "15.6px",
            letterSpacing: ".06em",
          }}
          fill="rgba(255,255,255,.62)"
        >
          <textPath href="#stB" startOffset="16">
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
              top: "1980px",
              width: k.w,
              height: "132px",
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
                  "linear-gradient(112deg, rgba(255,255,255,0) 41%, rgba(255,255,255,.42) 47%, rgba(255,255,255,.10) 51%, rgba(255,255,255,.26) 53%, rgba(255,255,255,0) 60%) 0 0 / 420% 100% no-repeat, linear-gradient(180deg, #a3abb5 0%, #ccd3da 58%, #eef1f4 100%) 0 0 / 100% 100% no-repeat",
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
      <svg
        aria-hidden="true"
        width="1440"
        height="474"
        style={{ position: "absolute", left: "0", top: "1920px", overflow: "visible", pointerEvents: "none" }}
      >
        <path d={v.sF} fill="none" stroke="#7d0a1d" strokeWidth="30" />
        <path d={v.sF} fill="none" stroke="#c4122f" strokeWidth="27" />
        <path d={v.sF} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="12.6" />
        <path id="stF" d={v.sF} fill="none" stroke="#c4122f" strokeWidth="10.8" />
        <path d={v.sF} fill="none" stroke="rgba(0,0,0,.22)" strokeWidth="30" strokeDasharray="12.6 9999" />
        <path d={v.sF} fill="none" stroke="rgba(0,0,0,.30)" strokeWidth="30" strokeDasharray="6.0 9999" />
        <text
          dy="5.7"
          style={{
            fontFamily: "Anybody, sans-serif",
            fontWeight: "800",
            fontSize: "15.6px",
            letterSpacing: ".06em",
          }}
          fill="#ffffff"
        >
          <textPath href="#stF" startOffset="16">
            {"BENNY   </>   BENNY   </>   BENNY   </>   "}
          </textPath>
        </text>
      </svg>
      <div
        aria-hidden="true"
        className="pane"
        style={{
          left: "128px",
          top: "2728px",
          width: "184px",
          height: "60px",
          borderRadius: "30px",
          opacity: v.pillOn,
          transform: v.pillAt,
          background: "linear-gradient(140deg, #3b3f46 0%, #212429 44%, #2a2d33 100%)",
        }}
      />
    </>
  );
}
