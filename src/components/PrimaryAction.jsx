import decisionTopography from "../assets/decision-topography.jpg";

const bodyFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const displayFont =
  '"Space Grotesk", Inter, ui-sans-serif, system-ui, sans-serif';

export default function PrimaryAction({ action }) {
  if (!action?.button_text) return null;

  return (
    <section
      style={{
        position: "relative",
        marginBottom: 28,
        borderRadius: 26,
        overflow: "hidden",
        background:
          "linear-gradient(135deg, rgba(30,78,80,0.84) 0%, rgba(18,49,53,0.8) 100%)",
        boxShadow:
          "0 14px 32px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${decisionTopography})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.2,
          mixBlendMode: "screen",
        }}
      />

      <div
        style={{
          position: "relative",
          padding: "12px",
        }}
      >
        <div
          style={{
            padding: "16px 16px 16px",
            borderRadius: 20,
            background:
              "linear-gradient(180deg, rgba(221,236,232,0.92) 0%, rgba(198,223,216,0.86) 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.46)",
          }}
        >
          {action.label ? (
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 10,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "rgba(21, 58, 60, 0.64)",
                marginBottom: 10,
                fontWeight: 800,
              }}
            >
              {action.label}
            </div>
          ) : null}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: displayFont,
                fontSize: 24,
                lineHeight: 0.95,
                letterSpacing: "-0.055em",
                color: "#132326",
                fontWeight: 700,
                maxWidth: "16ch",
                textWrap: "balance",
              }}
            >
              {action.button_text}
            </div>

            <div
              style={{
                flexShrink: 0,
                width: 40,
                height: 40,
                borderRadius: 999,
                display: "grid",
                placeItems: "center",
                background: "linear-gradient(180deg, #18393b 0%, #102628 100%)",
                color: "#e8f1ef",
                fontSize: 18,
                fontWeight: 800,
                fontFamily: bodyFont,
              }}
            >
              →
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}