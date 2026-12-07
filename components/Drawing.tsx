/** Linework illustrations for the technical drawings category. */
export default function Drawing({ kind }: { kind: "plan" | "ceiling" | "elevation" }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0a3a35] p-8">
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        stroke="#c9a66b"
        strokeWidth="1.1"
        style={{ backgroundImage: "linear-gradient(rgba(201,166,107,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(201,166,107,.07) 1px,transparent 1px)", backgroundSize: "20px 20px" }}
      >
        {kind === "plan" && (
          <g>
            <path d="M30 30h340v240H30z" strokeWidth="4" />
            <path d="M200 30v95M200 165v105M30 150h110M180 150h20M260 150h110" strokeWidth="3" />
            <path d="M140 150a40 40 0 0 1 40-40M200 125a40 40 0 0 0 40 40" strokeDasharray="3 3" />
            <rect x="55" y="55" width="90" height="60" rx="3" />
            <path d="M55 70h90M65 115v10M135 115v10" />
            <rect x="240" y="60" width="100" height="70" rx="4" />
            <rect x="248" y="68" width="40" height="22" rx="3" />
            <rect x="292" y="68" width="40" height="22" rx="3" />
            <circle cx="110" cy="210" r="28" />
            <circle cx="110" cy="210" r="5" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2;
              return <rect key={i} x={110 + Math.cos(a) * 40 - 7} y={210 + Math.sin(a) * 40 - 7} width="14" height="14" rx="3" />;
            })}
            <path d="M230 190h120v60H230zM230 205h120" />
            <path d="M22 290h356M22 285v10M378 285v10" strokeWidth="0.8" />
            <text x="200" y="298" fill="#c9a66b" stroke="none" fontSize="8" textAnchor="middle" letterSpacing="2">
              6400
            </text>
          </g>
        )}
        {kind === "ceiling" && (
          <g>
            <path d="M30 30h340v240H30z" strokeWidth="4" />
            <rect x="70" y="65" width="260" height="170" />
            <rect x="85" y="80" width="230" height="140" strokeDasharray="5 4" />
            <ellipse cx="200" cy="150" rx="70" ry="40" />
            <ellipse cx="200" cy="150" rx="55" ry="28" strokeDasharray="2 3" />
            {[100, 150, 250, 300].map((x) =>
              [100, 200].map((y) => (
                <g key={`${x}-${y}`}>
                  <circle cx={x} cy={y} r="6" />
                  <path d={`M${x - 9} ${y}h18M${x} ${y - 9}v18`} strokeWidth="0.6" />
                </g>
              )),
            )}
            <circle cx="200" cy="150" r="10" strokeWidth="1.6" />
            <path d="M30 48h340M30 252h340" strokeDasharray="8 4" strokeWidth="0.7" />
          </g>
        )}
        {kind === "elevation" && (
          <g>
            <path d="M40 260h320" strokeWidth="4" />
            <rect x="70" y="40" width="260" height="220" strokeWidth="2.4" />
            <path d="M70 70h260M157 70v190M243 70v190M70 220h260" />
            <path d="M150 140v20M164 140v20M236 140v20M250 140v20" strokeWidth="2" />
            <path d="M157 70 70 220M157 70l86 150" strokeDasharray="3 4" strokeWidth="0.7" />
            <path d="M80 235h67M167 235h66M253 235h67M80 245h67M167 245h66M253 245h67" />
            <path d="M355 40v220M350 40h10M350 260h10M70 280h260M70 275v10M330 275v10" strokeWidth="0.8" />
            <text x="200" y="295" fill="#c9a66b" stroke="none" fontSize="8" textAnchor="middle" letterSpacing="2">
              2700
            </text>
            <text x="372" y="154" fill="#c9a66b" stroke="none" fontSize="8" textAnchor="middle" letterSpacing="2" transform="rotate(90 372 154)">
              2400
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
