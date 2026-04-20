import { Link } from "react-router-dom";
import decisionTopography from "../assets/decision-topography.jpg";
import signalGlass from "../assets/signal-glass.jpg";

const bodyFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const displayFont =
  '"Space Grotesk", Inter, ui-sans-serif, system-ui, sans-serif';

function normalizeRelatedItem(item) {
  return {
    question: item?.target_title || "",
    href: item?.target_slug ? `/${item.target_slug}` : null,
  };
}

export default function RelatedQuestions({ related }) {
  if (!Array.isArray(related) || related.length === 0) {
    return null;
  }

  const items = related.map(normalizeRelatedItem).filter((item) => item.question);

  if (!items.length) return null;

  return (
    <section
      style={{
        position: "relative",
        marginBottom: 44,
        paddingTop: 18,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "-10px -12px -14px -12px",
          borderRadius: 42,
          background:
            "linear-gradient(135deg, rgba(160,104,46,0.18) 0%, rgba(110,73,34,0.08) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: -10,
          top: 0,
          width: 182,
          height: 92,
          borderRadius: 30,
          overflow: "hidden",
          opacity: 0.1,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${decisionTopography})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "screen",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: -8,
          bottom: 10,
          width: 136,
          height: 78,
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
            mixBlendMode: "screen",
          }}
        />
      </div>

      <div style={{ position: "relative", padding: "0 2px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: 18,
          }}
        >
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 17,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "rgba(112, 72, 30, 0.9)",
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            Related questions
          </div>

          <div
            style={{
              flex: 1,
              maxWidth: 138,
              height: 2,
              borderRadius: 999,
              background:
                "linear-gradient(90deg, rgba(161, 108, 48, 0.34) 0%, rgba(161, 108, 48, 0.1) 100%)",
            }}
          />
        </div>

        <div
          style={{
            borderRadius: 34,
            overflow: "hidden",
            background:
              "linear-gradient(180deg, rgba(110,74,36,0.94) 0%, rgba(88,59,29,0.98) 100%)",
            boxShadow:
              "0 16px 34px rgba(149, 121, 84, 0.16), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          {items.map((item, i) =>
            item.href ? (
              <Link
                key={`${item.question}-${i}`}
                to={item.href}
                style={{
                  display: "block",
                  textDecoration: "none",
                  color: "inherit",
                  padding: "22px 20px 22px",
                  borderBottom:
                    i === items.length - 1
                      ? "none"
                      : "1px solid rgba(248, 226, 196, 0.12)",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 20,
                    top: 18,
                    width: 32,
                    height: 2,
                    borderRadius: 999,
                    background:
                      i === 0
                        ? "rgba(244, 197, 126, 0.72)"
                        : "rgba(244, 197, 126, 0.28)",
                  }}
                />

                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 27,
                    lineHeight: 0.96,
                    letterSpacing: "-0.045em",
                    color: "#f6ead6",
                    fontWeight: 700,
                    maxWidth: "15ch",
                    textWrap: "balance",
                    paddingTop: 10,
                  }}
                >
                  {item.question}
                </div>
              </Link>
            ) : (
              <div
                key={`${item.question}-${i}`}
                style={{
                  padding: "22px 20px 22px",
                  borderBottom:
                    i === items.length - 1
                      ? "none"
                      : "1px solid rgba(248, 226, 196, 0.12)",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 20,
                    top: 18,
                    width: 32,
                    height: 2,
                    borderRadius: 999,
                    background:
                      i === 0
                        ? "rgba(244, 197, 126, 0.72)"
                        : "rgba(244, 197, 126, 0.28)",
                  }}
                />

                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 27,
                    lineHeight: 0.96,
                    letterSpacing: "-0.045em",
                    color: "rgba(246, 234, 214, 0.62)",
                    fontWeight: 700,
                    maxWidth: "15ch",
                    textWrap: "balance",
                    paddingTop: 10,
                  }}
                >
                  {item.question}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}