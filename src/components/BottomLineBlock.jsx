const bodyFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const displayFont =
  '"Space Grotesk", Inter, ui-sans-serif, system-ui, sans-serif';

function normalizeBottomLine(bottomLine) {
  if (!bottomLine) return null;

  if (typeof bottomLine === "string") {
    return {
      label: "Bottom line",
      text: bottomLine,
    };
  }

  if (typeof bottomLine === "object" && bottomLine.text) {
    return {
      label: bottomLine.label || "Bottom line",
      text: bottomLine.text,
    };
  }

  return null;
}

export default function BottomLineBlock({ bottomLine }) {
  const normalized = normalizeBottomLine(bottomLine);
  if (!normalized?.text) return null;

  return (
    <section
      style={{
        marginBottom: 36,
      }}
    >
      <div
        style={{
          borderRadius: 32,
          background:
            "linear-gradient(135deg, rgba(222,230,239,0.92) 0%, rgba(213,223,235,0.84) 100%)",
          boxShadow:
            "0 12px 26px rgba(155, 170, 180, 0.12), inset 0 1px 0 rgba(255,255,255,0.72)",
          padding: "20px 20px 22px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.11em",
              color: "rgba(50, 67, 90, 0.86)",
              fontWeight: 800,
              lineHeight: 1,
            }}
          >
            {normalized.label}
          </div>

          <div
            style={{
              flex: 1,
              maxWidth: 140,
              height: 1.5,
              borderRadius: 999,
              background:
                "linear-gradient(90deg, rgba(89, 110, 144, 0.26) 0%, rgba(89, 110, 144, 0.1) 100%)",
            }}
          />
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 29,
            lineHeight: 0.95,
            letterSpacing: "-0.068em",
            color: "#203244",
            fontWeight: 700,
            maxWidth: "16ch",
          }}
        >
          {normalized.text}
        </div>
      </div>
    </section>
  );
}