export default function Music({ v }) {
  return (
    <section
      id="music"
      aria-label="Music"
      className="hall"
      style={{
        position: "absolute",
        left: "calc(var(--gx) * -1)",
        top: "calc(15369px - var(--gy))",
        width: "var(--vw)",
        height: "calc(4990px + 2 * var(--gy))",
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
        {"Music"}
      </h2>
      <div
        style={{
          position: "sticky",
          top: "0",
          height: "var(--vh)",
          overflow: "hidden",
          background: "#05070c",
        }}
      >
        <div className="box">
          <div className="cover music">
            <img
              className="p-first"
              src="/films/music-desktop-first.webp"
              alt="A black grand piano with Benny on it, its strings glowing red, in front of the word Music"
              draggable="false"
              loading="lazy"
            />
            <canvas aria-hidden="true" className="p-film" width="1600" height="900" />
          </div>
        </div>
        <div className="box ui">
          <div className="p-line" style={{ left: "952px", width: "420px", top: "632px" }}>
            <p
              style={{
                margin: "0",
                fontWeight: "600",
                fontSize: "29px",
                lineHeight: "38px",
                letterSpacing: "-.01em",
                color: "#f1f3f6",
                textWrap: "balance",
              }}
            >
              {"Gospel piano taught me timing, space and when to leave something out."}
            </p>
            <p
              style={{
                margin: "12px 0 0",
                fontWeight: "600",
                fontSize: "18px",
                lineHeight: "24px",
                color: "#b9c0ca",
              }}
            >
              {"Scroll to sit down and play"}
            </p>
          </div>
        </div>
        <div className="box">
          <div className="cover music">
            <div
              className="p-keys"
              role="application"
              aria-roledescription="piano"
              aria-label="A piano you can play. Press the keys, or type A to L for white keys and W, E, T, Y, U, O for black ones."
              tabIndex={0}
              onPointerDown={v.press3}
              onPointerMove={v.slide3}
              onPointerUp={v.raise3}
              onPointerCancel={v.raise3}
              onPointerEnter={v.hover3}
              onPointerLeave={v.away3}
              onKeyDown={v.type3}
              onKeyUp={v.type3}
              onBlur={v.blur3}
              style={{ left: "67.7px", top: "624.8px", width: "1304.6px", height: "127.8px" }}
            />
          </div>
        </div>
        <div className="box ui">
          <div className="p-tools p-bar">
            <div aria-hidden="true" className="p-abc" style={{ opacity: v.abcOn }}>
              <span style={{ left: "659.1px", top: "723.8px", color: "#565d67" }}>{"A"}</span>
              <span style={{ left: "673.6px", top: "672.0px", color: "#b9c0ca" }}>{"W"}</span>
              <span style={{ left: "683.5px", top: "723.8px", color: "#565d67" }}>{"S"}</span>
              <span style={{ left: "696.8px", top: "672.0px", color: "#b9c0ca" }}>{"E"}</span>
              <span style={{ left: "707.8px", top: "723.8px", color: "#565d67" }}>{"D"}</span>
              <span style={{ left: "732.2px", top: "723.8px", color: "#565d67" }}>{"F"}</span>
              <span style={{ left: "743.2px", top: "672.0px", color: "#b9c0ca" }}>{"T"}</span>
              <span style={{ left: "756.5px", top: "723.8px", color: "#565d67" }}>{"G"}</span>
              <span style={{ left: "766.4px", top: "672.0px", color: "#b9c0ca" }}>{"Y"}</span>
              <span style={{ left: "780.9px", top: "723.8px", color: "#565d67" }}>{"H"}</span>
              <span style={{ left: "789.6px", top: "672.0px", color: "#b9c0ca" }}>{"U"}</span>
              <span style={{ left: "805.3px", top: "723.8px", color: "#565d67" }}>{"J"}</span>
              <span style={{ left: "829.6px", top: "723.8px", color: "#565d67" }}>{"K"}</span>
              <span style={{ left: "836.0px", top: "672.0px", color: "#b9c0ca" }}>{"O"}</span>
              <span style={{ left: "853.9px", top: "723.8px", color: "#565d67" }}>{"L"}</span>
              <span style={{ left: "859.1px", top: "672.0px", color: "#b9c0ca" }}>{"P"}</span>
              <span style={{ left: "878.3px", top: "723.8px", color: "#565d67" }}>{";"}</span>
              <span style={{ left: "902.6px", top: "723.8px", color: "#565d67" }}>{"’"}</span>
            </div>
            <p aria-live="polite" className="p-hint" style={{ left: "86px", top: "768px", fontSize: "17px" }}>
              {v.pnHint}
            </p>
            <button
              type="button"
              className="p-play"
              onClick={v.sing}
              style={{ left: "50%", top: "759px", height: "44px", padding: "0 22px", fontSize: "17px" }}
            >
              {v.noSong && (
                <>
                  <svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16">
                    <path
                      d="M1.500 1.700v12.600c0 .8.900 1.300 1.600.8l9.600-6.300c.6-.4.6-1.200 0-1.600L3.100.9c-.7-.5-1.600 0-1.600.8z"
                      fill="currentColor"
                    />
                  </svg>
                </>
              )}
              {v.isSong && (
                <>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
                    <rect x="1" y="1" width="12" height="12" rx="2.500" fill="currentColor" />
                  </svg>
                </>
              )}
              <span>{v.singSay}</span>
            </button>
            <p
              className="p-credit"
              style={{
                right: "86px",
                top: "765px",
                width: "330px",
                textAlign: "right",
                fontSize: "14px",
                lineHeight: "18px",
              }}
            >
              {"Piano recording: "}
              <a href="https://sfzinstruments.github.io/pianos/salamander" target="_blank" rel="noreferrer">
                {"Salamander Grand"}
              </a>
              {" by Alexander Holm, "}
              <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer">
                {"CC BY 3.0"}
              </a>
            </p>
          </div>
        </div>
      </div>
      <span
        aria-hidden="true"
        className="r-edge"
        style={{ top: "0", background: "linear-gradient(#0c0c0d, rgba(12,12,13,0))" }}
      />
    </section>
  );
}
