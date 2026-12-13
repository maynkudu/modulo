"use client";

import { MotionControls } from "@/registry/motion-controls/MotionControls";
import styles from "./interaction-demo.module.css";

export function MotionControlsDemo({ full = false }: { full?: boolean }) {
  return <div className={full ? styles.full : styles.preview}>
    <MotionControls />
  </div>;
}
