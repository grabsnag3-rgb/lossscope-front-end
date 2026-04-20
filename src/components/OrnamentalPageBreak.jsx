export default function OrnamentalPageBreak() {
  const line = "#7d8797";
  const soft = "rgba(125, 135, 151, 0.10)";

  return (
    <div
      aria-hidden="true"
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        margin: "24px 0",
        pointerEvents: "none",
      }}
    >
      <svg
        viewBox="0 0 160 56"
        width="160"
        height="56"
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          <filter id="soften" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="0.35" result="blur" />
            <feOffset dy="0.15" result="offsetBlur" />
            <feMerge>
              <feMergeNode in="offsetBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#soften)">
          {/* halo */}
          <path
            d="M22 28
               C22 18, 30 12, 40 12
               C52 12, 61 20, 72 28
               C61 36, 52 44, 40 44
               C30 44, 22 38, 22 28
               C22 18, 30 12, 40 12
               C52 12, 61 20, 80 28
               C99 20, 108 12, 120 12
               C130 12, 138 18, 138 28
               C138 38, 130 44, 120 44
               C108 44, 99 36, 88 28
               C99 20, 108 12, 120 12"
            fill="none"
            stroke={soft}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* main form */}
          <path
            d="M22 28
               C22 18, 30 12, 40 12
               C52 12, 61 20, 72 28
               C61 36, 52 44, 40 44
               C30 44, 22 38, 22 28
               C22 18, 30 12, 40 12
               C52 12, 61 20, 80 28
               C99 20, 108 12, 120 12
               C130 12, 138 18, 138 28
               C138 38, 130 44, 120 44
               C108 44, 99 36, 88 28
               C99 20, 108 12, 120 12"
            fill="none"
            stroke={line}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* center petal */}
          <path
            d="M80 22
               C76 24.5, 74 26.5, 74 28
               C74 29.5, 76 31.5, 80 34
               C84 31.5, 86 29.5, 86 28
               C86 26.5, 84 24.5, 80 22 Z"
            fill="none"
            stroke={line}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}