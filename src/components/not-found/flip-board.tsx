"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/motion";
import styles from "./flip-board.module.css";

const DIGITS = "0123456789";
const TICK_MS = 75;
const STAGGER_MS = 185;

/**
 * One split-flap cell: shuffles random digits, then lands on `target`.
 * Later cells flip longer and start later so the digits settle one by one.
 */
function FlipCell({ target, index }: { target: string; index: number }) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState("–");
  const [flips, setFlips] = useState(0);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const totalFlips = 9 + index * 5;
    let count = 0;
    let ticker: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      ticker = setInterval(() => {
        count += 1;
        setFlips(count);
        if (count >= totalFlips) {
          setShown(target);
          setSettled(true);
          clearInterval(ticker);
        } else {
          setShown(DIGITS[Math.floor(Math.random() * DIGITS.length)]);
        }
      }, TICK_MS);
    }, index * STAGGER_MS);
    return () => {
      clearTimeout(start);
      clearInterval(ticker);
    };
  }, [index, reduceMotion, target]);

  return (
    <div className={cn(styles.cell, (settled || reduceMotion) && styles.settled)}>
      <span key={flips} className={cn(styles.digit, flips > 0 && styles.flipping)}>
        {reduceMotion ? target : shown}
      </span>
    </div>
  );
}

/**
 * Departure-board style "404": each digit flips through random values before
 * settling. Decorative; the page's h1 carries the accessible meaning.
 */
export function FlipBoard({ code }: { code: string }) {
  return (
    <div className={styles.board} aria-hidden="true">
      {code.split("").map((digit, index) => (
        <FlipCell key={index} target={digit} index={index} />
      ))}
    </div>
  );
}
