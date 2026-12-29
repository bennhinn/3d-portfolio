export default function Dot({ v }) {
  return (
    <div style={{ position: "absolute", inset: "0", zIndex: "27", pointerEvents: "none" }}>
      <div style={{ position: "sticky", top: "var(--gy)", height: "0" }}>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "0",
            top: "0",
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#fff",
            boxShadow: "0 0 0 1px rgba(0,0,0,.35)",
            pointerEvents: "none",
            opacity: v.dotOn,
            transform: v.dotAt,
          }}
        />
      </div>
    </div>
  );
}
