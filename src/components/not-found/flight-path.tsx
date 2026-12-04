import styles from "./lost-in-transit.module.css";

const GOLD = "#d4af37";
const MUTED = "#a39d92";
const ARC_ID = "lost-in-transit-arc";

/**
 * Plane silhouette facing right, pivot at (0,0) so `animateMotion rotate="auto"`
 * keeps the nose on the path.
 */
const PLANE =
  "M 11,0 L 2.5,-4.5 L 4,-2 L -7,-2 L -9.5,-6.5 L -12,-5.5 L -8.5,-2 L -12.5,0 L -8.5,2 L -12,5.5 L -9.5,6.5 L -7,2 L 4,2 L 2.5,4.5 Z";

function PinRings({ cx }: { cx: number }) {
  return (
    <>
      <circle className={styles.pinRing} cx={cx} cy={148} r={9} fill="none" stroke={GOLD} strokeWidth={1.5} />
      <circle
        className={`${styles.pinRing} ${styles.pinRingLate}`}
        cx={cx}
        cy={148}
        r={9}
        fill="none"
        stroke={GOLD}
        strokeWidth={1}
      />
    </>
  );
}

function PinLabel({ x, children }: { x: number; children: string }) {
  return (
    <text x={x} y={167} fill={MUTED} textAnchor="middle" fontSize={10.5} letterSpacing="0.06em">
      {children}
    </text>
  );
}

/**
 * Dashed arc from HOME to GATE 404 that draws itself in, then a plane flies
 * it on a loop (SMIL, no JS). Hidden from assistive tech: purely decorative.
 */
export function FlightPath() {
  return (
    <div className={styles.flightTrack} aria-hidden="true">
      <svg className={styles.flightSvg} viewBox="0 0 740 175" fill="none" focusable="false">
        <path
          id={ARC_ID}
          className={styles.flightPath}
          d="M 55,148 C 190,18 550,18 685,148"
          stroke={GOLD}
          strokeWidth={1.6}
          strokeDasharray="9 7"
          strokeLinecap="round"
          opacity={0.5}
        />

        <PinRings cx={55} />
        <circle cx={55} cy={148} r={7} fill={GOLD} />
        <path
          d="M55 144.5 L51 148 L52.5 148 L52.5 151.5 L57.5 151.5 L57.5 148 L59 148 Z M53.5 151.5 L53.5 149.5 L56.5 149.5 L56.5 151.5 Z"
          fill="#0a0a0b"
        />
        <PinLabel x={55}>HOME</PinLabel>

        <PinRings cx={685} />
        <circle cx={685} cy={148} r={8} fill="rgba(212,175,55,0.12)" stroke={GOLD} strokeWidth={1.8} />
        <text x={685} y={152} fill={GOLD} textAnchor="middle" fontSize={11} fontWeight={800}>
          ?
        </text>
        <PinLabel x={685}>GATE 404</PinLabel>

        <g className={styles.plane} opacity={0}>
          <path d={PLANE} fill={GOLD} />
          <set attributeName="opacity" to="1" begin="3.2s" fill="freeze" />
          <animateMotion
            dur="8.5s"
            begin="3.2s"
            repeatCount="indefinite"
            rotate="auto"
            keyPoints="0;1;1"
            keyTimes="0;0.93;1"
            calcMode="spline"
            keySplines="0.45 0 0.55 1;0 0 1 1"
          >
            <mpath href={`#${ARC_ID}`} />
          </animateMotion>
        </g>
      </svg>
    </div>
  );
}
