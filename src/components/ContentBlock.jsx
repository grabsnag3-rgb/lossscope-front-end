import decisionTopography from "../assets/decision-topography.jpg";
import signalGlass from "../assets/signal-glass.jpg";

const bodyFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const displayFont =
  '"Space Grotesk", Inter, ui-sans-serif, system-ui, sans-serif';

const THEMES = [
  {
    wash:
      "linear-gradient(135deg, rgba(205,218,233,0.22) 0%, rgba(232,236,240,0.08) 100%)",
    accent: "rgba(92, 114, 148, 0.28)",
    art: decisionTopography,
    title: "#223445",
    body: "#324859",
    muted: "rgba(50, 72, 89, 0.76)",
    rule: "rgba(124, 140, 156, 0.14)",
    card: "rgba(255,255,255,0.18)",
  },
  {
    wash:
      "linear-gradient(135deg, rgba(203,218,214,0.20) 0%, rgba(234,238,236,0.08) 100%)",
    accent: "rgba(92, 130, 117, 0.24)",
    art: signalGlass,
    title: "#223947",
    body: "#36505a",
    muted: "rgba(54, 80, 90, 0.76)",
    rule: "rgba(122, 142, 146, 0.14)",
    card: "rgba(255,255,255,0.18)",
  },
  {
    wash:
      "linear-gradient(135deg, rgba(216,215,230,0.20) 0%, rgba(236,237,241,0.08) 100%)",
    accent: "rgba(101, 103, 143, 0.24)",
    art: decisionTopography,
    title: "#2a3247",
    body: "#45506a",
    muted: "rgba(69, 80, 106, 0.76)",
    rule: "rgba(134, 138, 154, 0.14)",
    card: "rgba(255,255,255,0.18)",
  },
];

function cleanItems(items) {
  return Array.isArray(items) ? items.filter(Boolean) : [];
}

function splitContent(block) {
  const text = block?.text?.trim() || "";
  const items = cleanItems(block?.items);

  if (text && items.length === 0) return { lead: text, lines: [] };
  if (text && items.length > 0) return { lead: text, lines: items };
  if (!text && items.length > 0) return { lead: "", lines: items };

  return { lead: "", lines: [] };
}

function normalizeTitle(title) {
  return (title || "").trim().toLowerCase();
}

function isOrnamentalBreakBlock(block) {
  const title = normalizeTitle(block?.title);
  return title === "use this quick threshold";
}

function isCompactSignalBlock(block) {
  const title = normalizeTitle(block?.title);
  return title === "what changes the answer";
}

function isExplanatoryBlock(block) {
  const title = normalizeTitle(block?.title);
  return title === "key factors" || title === "next step";
}

function OrnamentalBreak({ index = 0 }) {
  const theme = THEMES[index % THEMES.length];
  const lineColor = "rgba(37, 55, 76, 0.78)";
  const softLine = "rgba(37, 55, 76, 0.2)";
  const field = "rgba(255,255,255,0.18)";

  return (
    <section
      style={{
        position: "relative",
        marginBottom: 54,
        padding: "10px 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "-8px -10px -8px -10px",
          borderRadius: 44,
          background:
            "radial-gradient(circle at 50% 35%, rgba(255,255,255,0.38) 0%, rgba(246,248,249,0.18) 42%, rgba(233,238,241,0.08) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          height: 154,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "18px 10px 18px 10px",
            borderRadius: 36,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(247,249,250,0.06) 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.32)",
            opacity: 0.28,
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${theme.art})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.045,
            mixBlendMode: "multiply",
            filter: "grayscale(1)",
          }}
        />

        <div
          style={{
            position: "relative",
            width: 240,
            height: 112,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              height: 2,
              transform: "translateY(-50%)",
              background:
                "linear-gradient(90deg, rgba(37,55,76,0) 0%, rgba(37,55,76,0.42) 16%, rgba(37,55,76,0.68) 50%, rgba(37,55,76,0.42) 84%, rgba(37,55,76,0) 100%)",
              borderRadius: 999,
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              width: 2,
              transform: "translateX(-50%)",
              background:
                "linear-gradient(180deg, rgba(37,55,76,0) 0%, rgba(37,55,76,0.3) 16%, rgba(37,55,76,0.56) 50%, rgba(37,55,76,0.3) 84%, rgba(37,55,76,0) 100%)",
              borderRadius: 999,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 76,
              height: 76,
              transform: "translate(-50%, -50%) rotate(45deg)",
              border: `2px solid ${lineColor}`,
              borderRadius: 20,
              background: "rgba(255,255,255,0.06)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 32,
              height: 32,
              transform: "translate(-50%, -50%) rotate(45deg)",
              border: `2px solid ${lineColor}`,
              borderRadius: 10,
              background: "rgba(255,255,255,0.04)",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 18,
              top: "50%",
              width: 44,
              height: 2,
              transform: "translateY(-50%)",
              background: lineColor,
              borderRadius: 999,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 18,
              top: "50%",
              width: 44,
              height: 2,
              transform: "translateY(-50%)",
              background: lineColor,
              borderRadius: 999,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 46,
              top: "50%",
              width: 24,
              height: 24,
              transform: "translateY(-50%) rotate(45deg)",
              border: `2px solid ${lineColor}`,
              borderRadius: 8,
              background: field,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 46,
              top: "50%",
              width: 24,
              height: 24,
              transform: "translateY(-50%) rotate(45deg)",
              border: `2px solid ${lineColor}`,
              borderRadius: 8,
              background: field,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 12,
              width: 18,
              height: 18,
              transform: "translateX(-50%) rotate(45deg)",
              border: `2px solid ${lineColor}`,
              borderRadius: 6,
              background: field,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 12,
              width: 18,
              height: 18,
              transform: "translateX(-50%) rotate(45deg)",
              border: `2px solid ${lineColor}`,
              borderRadius: 6,
              background: field,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 68,
              top: 18,
              width: 32,
              height: 2,
              transform: "rotate(-28deg)",
              background: softLine,
              borderRadius: 999,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 68,
              top: 18,
              width: 32,
              height: 2,
              transform: "rotate(28deg)",
              background: softLine,
              borderRadius: 999,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 68,
              bottom: 18,
              width: 32,
              height: 2,
              transform: "rotate(28deg)",
              background: softLine,
              borderRadius: 999,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 68,
              bottom: 18,
              width: 32,
              height: 2,
              transform: "rotate(-28deg)",
              background: softLine,
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </section>
  );
}

function ExplanatoryBlock({ block, theme, lead, lines, index }) {
  return (
    <section
      style={{
        position: "relative",
        marginBottom: 52,
        padding: "12px 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "-10px -12px -12px -12px",
          borderRadius: 42,
          background: theme.wash,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: index % 2 === 0 ? -6 : "auto",
          left: index % 2 === 0 ? "auto" : -6,
          top: 8,
          width: 170,
          height: 86,
          borderRadius: 30,
          overflow: "hidden",
          opacity: 0.08,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${theme.art})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "multiply",
          }}
        />
      </div>

      <div style={{ position: "relative", padding: "0 2px" }}>
        {block.title ? (
          <div style={{ marginBottom: 16, position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: -2,
                top: 6,
                width: 42,
                height: 42,
                borderRadius: 18,
                background: theme.accent,
                filter: "blur(10px)",
                opacity: 0.38,
                pointerEvents: "none",
              }}
            />

            <h2
              style={{
                position: "relative",
                margin: 0,
                fontFamily: displayFont,
                fontSize: 32,
                lineHeight: 0.92,
                letterSpacing: "-0.08em",
                color: theme.title,
                fontWeight: 700,
                textWrap: "balance",
                maxWidth: "11ch",
              }}
            >
              {block.title}
            </h2>
          </div>
        ) : null}

        {lead ? (
          <div
            style={{
              marginBottom: lines.length ? 16 : 0,
              fontFamily: bodyFont,
              fontSize: 17,
              lineHeight: 1.55,
              letterSpacing: "-0.018em",
              color: theme.muted,
              fontWeight: 500,
              maxWidth: "32ch",
            }}
          >
            {lead}
          </div>
        ) : null}

        {lines.length > 0 ? (
          <div style={{ display: "grid", gap: 12 }}>
            {lines.map((line, i) => (
              <div
                key={i}
                style={{
                  padding: "16px 16px",
                  borderRadius: 18,
                  background: theme.card,
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.20)",
                  border: `1px solid ${theme.rule}`,
                  fontFamily: bodyFont,
                  fontSize: 16,
                  lineHeight: 1.48,
                  letterSpacing: "-0.016em",
                  color: theme.body,
                  fontWeight: 500,
                  maxWidth: "32ch",
                }}
              >
                {line}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function CompactSignalBlock({ block, theme, lines }) {
  const items = lines.length > 0 ? lines : cleanItems(block?.items);

  if (!items.length) return null;

  return (
    <section
      style={{
        position: "relative",
        marginBottom: 50,
        padding: "8px 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "-8px -10px -8px -10px",
          borderRadius: 38,
          background: theme.wash,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", padding: "0 2px" }}>
        {block.title ? (
          <div style={{ marginBottom: 18, position: "relative" }}>
            <h2
              style={{
                margin: 0,
                fontFamily: displayFont,
                fontSize: 31,
                lineHeight: 0.92,
                letterSpacing: "-0.08em",
                color: theme.title,
                fontWeight: 700,
                textWrap: "balance",
                maxWidth: "9ch",
              }}
            >
              {block.title}
            </h2>
          </div>
        ) : null}

        <div style={{ display: "grid", gap: 12 }}>
          {items.map((line, i) => (
            <div
              key={i}
              style={{
                padding: "14px 16px",
                borderRadius: 16,
                background: "rgba(255,255,255,0.16)",
                border: `1px solid ${theme.rule}`,
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
                fontFamily: bodyFont,
                fontSize: 13,
                lineHeight: 1.3,
                letterSpacing: "-0.01em",
                color: theme.body,
                fontWeight: 600,
                maxWidth: "32ch",
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ContentBlock({ block, index = 0 }) {
  if (!block) return null;

  if (isOrnamentalBreakBlock(block)) {
    return <OrnamentalBreak index={index} />;
  }

  const theme = THEMES[index % THEMES.length];
  const { lead, lines } = splitContent(block);

  if (isCompactSignalBlock(block)) {
    return <CompactSignalBlock block={block} theme={theme} lines={lines} />;
  }

  return (
    <ExplanatoryBlock
      block={block}
      theme={theme}
      lead={lead}
      lines={lines}
      index={index}
    />
  );
}