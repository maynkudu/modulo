"use client";

import { DitheredGlowTransition } from "@/registry/dithered-glow-transition/DitheredGlowTransition";
import styles from "./dithered-glow-transition-demo.module.css";

export function DitheredGlowTransitionDemo({ full = false }: { full?: boolean }) {
  return <div className={full ? styles.full : styles.preview}>
    <DitheredGlowTransition className={styles.cards} />
  </div>;
}
