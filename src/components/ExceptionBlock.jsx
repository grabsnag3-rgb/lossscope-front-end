import signalGlass from "../assets/signal-glass.jpg";

const bodyFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const displayFont =
  '"Space Grotesk", Inter, ui-sans-serif, system-ui, sans-serif';

function cleanItems(items) {
  return Array.isArray(items) ? items.filter(Boolean) : [];
}

export default function ExceptionBlock({ exception }) {
  if (!exception) return null;

  const items = cleanItems(exception.items);
  const hasContent = exception.title || exception.text || items.length > 0;
  if (!hasContent) return null;

  return (
    <section
      style={{
        position: "relative",
        marginBottom: 40,
        padding: "12px 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "-10px -12px -12px -12px",
          borderRadius: 40,
          background:
            "linear-gradient(135deg, rgba(222,214,201,0.34) 0%, rgba(237,231,223,0.12) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: -6,
          top: 8,
          width: 170,
          height: 84,
          borderRadius: 28,
          overflow: "hidden",
          opacity: 0.08,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${signalGlass})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "multiply",
          }}
        />
      </div>

      <div
        style={{
          position: "relative",
          padding: "0 2px",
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
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "rgba(95, 78, 59, 0.84)",
              fontWeight: 800,
              lineHeight: 1,
            }}
          >
            Exception
          </div>

          <div
            style={{
              flex: 1,
              maxWidth: 132,
              height: 1.5,
              borderRadius: 999,
              background:
                "linear-gradient(90deg, rgba(143, 118, 90, 0.3) 0%, rgba(143, 118, 90, 0.1) 100%)",
            }}
          />
        </div>

        {exception.title ? (
          <div style={{ marginBottom: 14, position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: -2,
                top: 6,
                width: 48,
                height: 48,
                borderRadius: 18,
                background: "rgba(168, 143, 115, 0.2)",
                filter: "blur(10px)",
                opacity: 0.5,
                pointerEvents: "none",
              }}
            />

            <h2
              style={{
                position: "relative",
                margin: 0,
                fontFamily: displayFont,
                fontSize: 30,
                lineHeight: 0.92,
                letterSpacing: "-0.07em",
                color: "#3a2f22",
                fontWeight: 700,
                maxWidth: "14ch",
                textWrap: "balance",
              }}
            >
              {exception.title}
            </h2>
          </div>
        ) : null}

        {exception.text ? (
          <div
            style={{
              marginBottom: items.length ? 14 : 0,
              fontFamily: bodyFont,
              fontSize: 18,
              lineHeight: 1.5,
              letterSpacing: "-0.018em",
              color: "#4a3b2a",
              fontWeight: 500,
              maxWidth: "31ch",
            }}
          >
            {exception.text}
          </div>
        ) : null}

        {items.length > 0 ? (
          <div style={{ display: "grid", gap: 14 }}>
            {items.map((item, i) => (
              <div
                key={i}
                style={{
                  paddingTop: i === 0 ? 0 : 14,
                  borderTop:
                    i === 0 ? "none" : "1px solid rgba(96, 80, 61, 0.14)",
                  fontFamily: bodyFont,
                  fontSize: 17,
                  lineHeight: 1.5,
                  letterSpacing: "-0.016em",
                  color: "#4a3b2a",
                  fontWeight: 500,
                  maxWidth: "31ch",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        ) : null}

        <div
          style={{
            marginTop: 18,
            width: 70,
            height: 2,
            borderRadius: 999,
            background: "rgba(168, 143, 115, 0.32)",
          }}
        />
      </div>
    </section>
  );
}