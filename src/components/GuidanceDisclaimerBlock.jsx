const bodyFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export default function GuidanceDisclaimerBlock() {
  return (
    <section
      style={{
        position: "relative",
        marginBottom: 42,
        padding: "6px 2px 0",
      }}
    >
      <div
        style={{
          borderRadius: 28,
          background:
            "linear-gradient(135deg, rgba(231,236,240,0.72) 0%, rgba(220,227,233,0.58) 100%)",
          boxShadow:
            "0 10px 24px rgba(149, 165, 178, 0.10), inset 0 1px 0 rgba(255,255,255,0.62)",
          padding: "20px 18px 18px",
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            color: "rgba(82, 99, 113, 0.68)",
            fontWeight: 800,
            marginBottom: 10,
          }}
        >
          How this guidance works
        </div>

        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 15,
            lineHeight: 1.58,
            letterSpacing: "-0.014em",
            color: "#314758",
            fontWeight: 500,
            marginBottom: 18,
            maxWidth: "34ch",
          }}
        >
LossScope pages use AI-assisted reasoning and structured decision logic to surface the key tradeoffs behind an insurance decision — deductible gap, likely payout, coverage uncertainty, hidden-damage risk, timing, and claim-record consequences — so you can get to a clearer answer faster.
        </div>

        <div
          style={{
            width: "100%",
            height: 1,
            background: "rgba(96, 116, 131, 0.14)",
            marginBottom: 16,
          }}
        />

        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            color: "rgba(82, 99, 113, 0.68)",
            fontWeight: 800,
            marginBottom: 10,
          }}
        >
          Important
        </div>

        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 14,
            lineHeight: 1.56,
            letterSpacing: "-0.012em",
            color: "rgba(49, 71, 88, 0.88)",
            fontWeight: 500,
            maxWidth: "35ch",
          }}
        >
          This is general decision guidance, not legal advice, insurance advice, or
          a coverage determination. Your actual outcome depends on your policy,
          insurer, location, and facts.
        </div>
      </div>
    </section>
  );
}