export default function Music({ v }) {
  return (
    <section
      id="music"
      aria-label="Music"
      className="hall"
      style={{
        position: "absolute",
        left: "calc(var(--gx) * -1)",
        top: "calc(14916px - var(--gy))",
        width: "var(--vw)",
        height: "calc(4444px + 2 * var(--gy))",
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
              src="/films/music-phone-first.webp"
              alt="A black grand piano with Benny on it, its strings glowing red, in front of the word Music"
              draggable="false"
              loading="lazy"
            />
            <canvas aria-hidden="true" className="p-film" width="780" height="1688" />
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
              style={{ left: "0px", top: "510.7px", width: "390px", height: "180.2px" }}
            />
          </div>
        </div>
        <div className="box ui">
          <div className="p-tools p-bar">
            <p
              aria-live="polite"
              className="p-hint"
              style={{ left: "20px", right: "20px", top: "696px", textAlign: "center", fontSize: "17px" }}
            >
              {v.pnHint}
            </p>
            <button
              type="button"
              className="p-play"
              onClick={v.sing}
              style={{ left: "50%", top: "731px", height: "50px", padding: "0 24px", fontSize: "18px" }}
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
                left: "20px",
                right: "20px",
                top: "799px",
                textAlign: "center",
                fontSize: "13px",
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
