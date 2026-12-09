import { DraggablePass } from "./DraggablePass";
const bodies = [
  "M100 12C150 14 186 40 182 96C178 150 140 186 100 190C58 186 20 150 18 96C16 42 52 10 100 12Z",
  "M30 60C50 20 150 14 176 56C196 90 184 150 140 174C100 192 44 180 24 134C12 106 16 80 30 60Z",
  "M100 16C156 16 190 56 184 108C178 160 134 190 92 186C46 182 14 146 18 96C22 50 56 16 100 16Z",
  "M60 20C110 4 170 22 180 80C190 140 150 190 100 188C50 186 12 150 20 90C24 56 38 28 60 20Z",
];
export function Character({
  i: variant = 0,
  fill = "var(--paper)",
}: {
  i?: number;
  fill?: string;
}) {
  const i = variant % bodies.length;
  return (
    <svg
      className="character"
      aria-hidden="true"
      viewBox="0 0 200 200"
      stroke="#111"
      strokeWidth="5"
      strokeLinejoin="round"
    >
      <path d={bodies[i]} fill="#111" transform="translate(3 4)" />
      <path d={bodies[i]} fill={fill} />
      {i === 2 && (
        <>
          <path d="M110 40l9-28" />
          <circle cx="120" cy="11" r="9" fill="var(--accent)" />
        </>
      )}
      <g className="eyes">
        {[78, 115].map((x, j) => (
          <g key={x}>
            <ellipse
              cx={x}
              cy="83"
              rx={i === 3 && j ? 21 : 16}
              ry="23"
              fill="white"
            />
            <ellipse cx={x + 4} cy="87" rx="6" ry="10" fill="#111" />
          </g>
        ))}
      </g>
      <path
        d={
          [
            "M76 119q24 35 50-3q-24 13-50 3Z",
            "M75 115q28-13 52 0q-9 50-52 0Z",
            "M78 125h46",
            "M82 124q18 17 39-4",
          ][i]
        }
        fill={i < 2 ? "#111" : "none"}
        strokeLinecap="round"
      />
    </svg>
  );
}
export function HangingCard({returnOnRelease=false}:{returnOnRelease?:boolean}={}) {
  if (returnOnRelease) {
    return (
      <DraggablePass returnOnRelease>
        <div className="studio-clip" aria-hidden="true" />
        <div className="studio-pass">
          <span className="studio-slot" aria-hidden="true" />
          <div className="studio-monogram" aria-hidden="true">CS</div>
          <strong>Chauhan Smit</strong>
          <div className="studio-pass-foot"><span aria-hidden="true" /><small>CS / 001</small></div>
        </div>
      </DraggablePass>
    );
  }
  return (
    <DraggablePass returnOnRelease={returnOnRelease}>
      <div className="clip" />
      <div className="idcard">
        <div className="slot" />
        <div className="portrait">
          <Character fill="var(--lime)" />
        </div>
        <strong>SMIT</strong>
        <small>Security / Hardware / Web</small>
        <div className="barcode">
          <i />
          <small>ID 0001</small>
        </div>
      </div>
    </DraggablePass>
  );
}
export function Sticker({ i }: { i: number }) {
  return (
    <div className={"sticker s" + i}>
      <span aria-hidden="true">{["✳", "⌁", "↗"][i]}</span>
      {["Privacy first", "ESP32 + MQTT", "Browser local"][i]}
    </div>
  );
}
export function Badge() {
  return (
    <svg className="badge" viewBox="0 0 150 150" aria-hidden="true">
      <circle cx="75" cy="75" r="73" fill="#111" />
      <defs>
        <path id="ring" d="M75 75m-53 0a53 53 0 1 1 106 0a53 53 0 1 1-106 0" />
      </defs>
      <text fill="var(--lime)" fontSize="16" fontFamily="monospace">
        <textPath href="#ring" textLength="332">
          PORTFOLIO 2026 · PORTFOLIO 2026 ·{" "}
        </textPath>
      </text>
      <circle
        cx="75"
        cy="75"
        r="17"
        fill="var(--accent)"
        stroke="white"
        strokeWidth="3"
      />
    </svg>
  );
}



