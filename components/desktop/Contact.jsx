export default function Contact({ v }) {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="bed"
      style={{
        position: "absolute",
        left: "calc(var(--gx) * -1)",
        top: "calc(19279px - var(--gy))",
        width: "var(--vw)",
        height: "calc(3470px + 2 * var(--gy))",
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
            <canvas aria-hidden="true" className="b-film" width="1600" height="900" />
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
              <div
                className={v.cls4}
                style={{ width: "1600px", height: "900px", transform: "scale(0.9)", transformOrigin: "0 0" }}
              >
                <div className="pane">
                  <div className="tint" />
                  <h2>{"Hello"}</h2>
                  <form className="form" aria-label="Write to Benny" onSubmit={v.send4}>
                    <p>{"Got something in mind?"}</p>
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
                  <div className="thanks" role="status">
                    <p tabIndex={-1}>{"Thank you."}</p>
                    <span>{"I’ll write back soon."}</span>
                    <button type="button" className="go" onClick={v.again4}>
                      {"Write another"}
                    </button>
                  </div>
                </div>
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
