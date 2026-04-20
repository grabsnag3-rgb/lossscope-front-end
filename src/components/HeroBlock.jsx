const bodyFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const brandFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const displayFont =
  '"Space Grotesk", Inter, ui-sans-serif, system-ui, sans-serif';

function getQuestionText(hero, fallbackTitle) {
  return hero?.title || fallbackTitle || "What should I do next?";
}

function BrandLockup() {
  return (
    <div
      style={{
        position: "relative",
        margin: "0 auto 34px",
        width: "100%",
        maxWidth: 396,
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: 24,
          background: "#0a0c0f",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow:
            "0 26px 60px rgba(13, 17, 23, 0.34), inset 0 1px 0 rgba(255,255,255,0.04)",
          padding: "18px 18px 18px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 52,
              minWidth: 52,
              height: 52,
              borderRadius: 14,
              background: "#11151a",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                width: 20,
                height: 20,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 6,
                  border: "2px solid #ffffff",
                  transform: "rotate(45deg)",
                }}
              />
            </div>
          </div>

          <div style={{ minWidth: 0, flex: 1 }}>
            <div
              style={{
                fontFamily: brandFont,
                fontSize: 28,
                lineHeight: 0.94,
                letterSpacing: "-0.07em",
                color: "#ffffff",
                fontWeight: 800,
              }}
            >
              LossScope
            </div>

            <div
              style={{
                marginTop: 7,
                fontFamily: bodyFont,
                fontSize: 11,
                lineHeight: 1.2,
                letterSpacing: "0.02em",
                color: "rgba(255,255,255,0.56)",
                fontWeight: 500,
              }}
            >
              Insurance guidance, reduced to signal.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WatermarkPause() {
  return (
    <div
      style={{
        position: "relative",
        height: 280,
        marginTop: 38,
        marginBottom: 82,
        overflow: "visible",
      }}
    >
      <style>
        {`
          @keyframes lossscopeDarkPulse {
            0% {
              opacity: 0.72;
              transform: scale(1.00);
            }
            50% {
              opacity: 1;
              transform: scale(1.025);
            }
            100% {
              opacity: 0.72;
              transform: scale(1.00);
            }
          }

          @keyframes lossscopeWordmarkDarkPulse {
            0% {
              opacity: 0.22;
            }
            50% {
              opacity: 0.34;
            }
            100% {
              opacity: 0.22;
            }
          }
        `}
      </style>

      <div
        style={{
          position: "absolute",
          left: 18,
          right: 18,
          top: 18,
          bottom: 18,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "-10% -10%",
            background: `
              radial-gradient(ellipse at center,
                rgba(64,72,80,0.00) 0%,
                rgba(64,72,80,0.00) 18%,
                rgba(64,72,80,0.18) 36%,
                rgba(64,72,80,0.34) 50%,
                rgba(64,72,80,0.18) 64%,
                rgba(64,72,80,0.00) 82%,
                rgba(64,72,80,0.00) 100%
              )
            `,
            filter: "blur(28px)",
            animation: "lossscopeDarkPulse 6s ease-in-out infinite",
            transformOrigin: "center center",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: "-12% -12%",
            backgroundImage: `
              linear-gradient(110deg,
                rgba(52,58,66,0) 0%,
                rgba(52,58,66,0.00) 16%,
                rgba(52,58,66,0.12) 32%,
                rgba(52,58,66,0.22) 50%,
                rgba(52,58,66,0.12) 68%,
                rgba(52,58,66,0.00) 84%,
                rgba(52,58,66,0) 100%
              ),
              linear-gradient(116deg,
                rgba(72,78,86,0) 0%,
                rgba(72,78,86,0.00) 18%,
                rgba(72,78,86,0.08) 36%,
                rgba(72,78,86,0.16) 52%,
                rgba(72,78,86,0.08) 70%,
                rgba(72,78,86,0.00) 86%,
                rgba(72,78,86,0) 100%
              )
            `,
            filter: "blur(24px)",
            opacity: 0.9,
            animation: "lossscopeDarkPulse 7.5s ease-in-out infinite",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: brandFont,
            fontSize: 20,
            lineHeight: 1,
            letterSpacing: "-0.06em",
            color: "#4a525a",
            fontWeight: 800,
            userSelect: "none",
            whiteSpace: "nowrap",
            animation: "lossscopeWordmarkDarkPulse 5.8s ease-in-out infinite",
          }}
        >
          LossScope
        </div>
      </div>
    </div>
  );
}

export default function HeroBlock({ hero, pageTitle }) {
  const question = getQuestionText(hero, pageTitle);

  return (
    <section
      style={{
        position: "relative",
        marginBottom: 30,
        padding: "14px 10px 10px",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "0 0 18px 0",
          borderRadius: 40,
          background:
            "radial-gradient(circle at 50% 0%, rgba(202,219,232,0.82) 0%, rgba(217,228,236,0.72) 22%, rgba(231,236,240,0.48) 42%, rgba(239,242,243,0) 78%)",
          pointerEvents: "none",
        }}
      />

      <BrandLockup />
      <WatermarkPause />

      <div
        style={{
          position: "relative",
          padding: "0 6px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "-10px -8px -10px -8px",
            borderRadius: 34,
            background:
              "radial-gradient(circle at 20% 20%, rgba(194,207,233,0.38) 0%, rgba(194,207,233,0.14) 24%, rgba(255,255,255,0) 54%), radial-gradient(circle at 84% 72%, rgba(171,198,190,0.26) 0%, rgba(171,198,190,0.1) 24%, rgba(255,255,255,0) 58%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "relative",
            borderRadius: 32,
            padding: "22px 20px 24px",
            background:
              "linear-gradient(135deg, rgba(233,239,245,0.98) 0%, rgba(222,232,240,0.92) 100%)",
            boxShadow:
              "0 14px 30px rgba(149, 165, 178, 0.18), inset 0 1px 0 rgba(255,255,255,0.86)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "rgba(87, 106, 122, 0.7)",
              textAlign: "center",
              fontWeight: 800,
              marginBottom: 12,
            }}
          >
            Current question
          </div>

          <div
            style={{
              maxWidth: 320,
              margin: "0 auto",
              fontFamily: displayFont,
              textAlign: "center",
              fontSize: 31,
              lineHeight: 0.92,
              letterSpacing: "-0.07em",
              color: "#1f3141",
              fontWeight: 700,
              textWrap: "balance",
            }}
          >
            {question}
          </div>

          <div
            style={{
              width: 64,
              height: 2,
              borderRadius: 999,
              margin: "16px auto 0",
              background: "rgba(110, 132, 151, 0.34)",
            }}
          />
        </div>
      </div>
    </section>
  );
}