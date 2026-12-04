import { House, Globe, Plane } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { FlightPath } from "./flight-path";
import { FlipBoard } from "./flip-board";
import styles from "./lost-in-transit.module.css";

const CLOUDS = [
  { className: styles.cloud1, w: 260, h: 100, e: [[130, 68, 105, 28], [90, 54, 65, 34], [168, 56, 58, 30], [130, 48, 48, 26]] },
  { className: styles.cloud2, w: 320, h: 110, e: [[160, 76, 128, 30], [110, 60, 78, 38], [210, 62, 72, 32], [160, 54, 58, 28]] },
  { className: styles.cloud3, w: 180, h: 80, e: [[90, 56, 72, 22], [62, 44, 44, 26], [118, 46, 40, 22], [90, 38, 34, 20]] },
  { className: styles.cloud4, w: 230, h: 92, e: [[115, 64, 92, 25], [80, 52, 56, 30], [152, 54, 50, 26], [115, 46, 42, 22]] },
] as const;

function Clouds() {
  return CLOUDS.map(({ className, w, h, e }) => (
    <svg
      key={className}
      className={`${styles.cloud} ${className}`}
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
      focusable="false"
    >
      {e.map(([cx, cy, rx, ry]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill="currentColor" />
      ))}
    </svg>
  ));
}

/** Decorative boarding pass: HOM → ???, a split-flap "404" and a red status strip. */
function BoardingPass() {
  return (
    <div className={styles.pass} aria-hidden="true">
      <div className={styles.passHeader}>
        <span className={styles.passBrand}>
          <Plane className="size-3.5" />
          Simphonia
        </span>
        <span className={styles.passTag}>Boarding Pass</span>
      </div>
      <div className={styles.route}>
        <div className={styles.station}>
          <span className={styles.stationCode}>HOM</span>
          <span className={styles.stationLabel}>Origin</span>
        </div>
        <div className={styles.arrow}>
          <span className={styles.arrowLine} />
          <Plane className="size-4" />
          <span className={styles.arrowLine} />
        </div>
        <div className={styles.station}>
          <span className={`${styles.stationCode} ${styles.stationUnknown}`}>???</span>
          <span className={styles.stationLabel}>Destination</span>
        </div>
      </div>
      <FlipBoard code="404" />
      <div className={styles.passFooter}>
        <span className={styles.statusDot} />
        Status: Destination Not Found
      </div>
    </div>
  );
}

/**
 * The site's 404, restored from the pre-Next.js static site: a flight that
 * never reaches its gate, a boarding pass to nowhere and a way back home.
 */
export function LostInTransit() {
  return (
    <section className={styles.section} aria-labelledby="not-found-title">
      <div className={`${styles.orb} ${styles.orbGold}`} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orbViolet}`} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orbCenter}`} aria-hidden="true" />
      <Clouds />
      <FlightPath />
      <div className={styles.content}>
        <BoardingPass />
        <h1 id="not-found-title" className="mb-4 text-[clamp(1.7rem,4.5vw,2.25rem)] font-bold tracking-[-0.025em]">
          Lost in Transit
        </h1>
        <p className="mb-12 text-[1.0625rem] leading-[1.75] text-muted-foreground">
          Looks like this destination isn&apos;t on our eSIM network yet.
          <br />
          Let&apos;s get you back to somewhere familiar.
        </p>
        <div className="flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
          <ButtonLink href="/" variant="cta" size="cta">
            <House data-icon="inline-start" />
            Go Home
          </ButtonLink>
          <ButtonLink href="/destinations" variant="ctaOutline" size="cta">
            <Globe data-icon="inline-start" />
            Browse Destinations
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
