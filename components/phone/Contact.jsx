export default function Contact({ v }) {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="bed"
      style={{
        position: "absolute",
        left: "calc(var(--gx) * -1)",
        top: "calc(18306px - var(--gy))",
        width: "var(--vw)",
        height: "calc(3104px + 2 * var(--gy))",
        pointerEvents: "none",
      }}
    >
      <div
        className="b-stick"
        style={{
          position: "sticky",
          top: "0",
          height: "var(--vh)",
          overflow: "hidden",
          background: "#000",
          visibility: "hidden",
          pointerEvents: "auto",
        }}
      >
        <div className="box">
          <div className="cover contact">
            <canvas aria-hidden="true" className="b-film" width="780" height="1688" />
            <video
              className="b-loop"
              muted
              loop
              playsInline
              preload="auto"
              tabIndex={-1}
              aria-hidden="true"
            />
            <div className="b-words" style={{ opacity: "0", visibility: "hidden" }}>
              <div className={v.cls4} style={{}}>
                <div className="card">
                  <div className="side" />
                  <div className="shade" />
                  <div className="frost" />
                  <div className="hi">
                    <h2 className="big">{"Hello"}</h2>
                    <p className="say">{v.line4}</p>
                    <button type="button" className="go" onClick={v.write4}>
                      {"Write to me"}
                    </button>
                  </div>
                  <form className="form" aria-label="Write to Benny" onSubmit={v.send4}>
                    <div className="top">
                      <button type="button" className="back" aria-label="Back" onClick={v.back4}>
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 22 22"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M13.5 5 7.5 11l6 6" />
                        </svg>
                      </button>
                      <h2>{"Write to me"}</h2>
                    </div>
                    <label>
                      {"Your name"}
                      <input type="text" name="name" autoComplete="name" required maxLength={100} />
                    </label>
                    <label>
                      {"Your email"}
                      <input type="email" name="email" autoComplete="email" required maxLength={254} />
                    </label>
                    <label className="grow">
                      {"Your message"}
                      <textarea name="message" required maxLength={3000} />
                    </label>
                    <input
                      type="text"
                      name="website"
                      className="trap"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />
                    <div className="oops" role="alert">
                      {v.oops4}
                    </div>
                    <button type="submit" className="go" disabled={v.busy4}>
                      {v.send4say}
                    </button>
                  </form>
                </div>
                <div className="lit" />
                <div className="out">
                  <a href="https://github.com/bennhinn" target="_blank" rel="noopener">
                    {"GitHub"}
                  </a>
                  <a
                    href="https://www.linkedin.com/in/bennhinn-mwangi-512776334"
                    target="_blank"
                    rel="noopener"
                  >
                    {"LinkedIn"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
