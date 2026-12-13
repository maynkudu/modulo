"use client";

import { FormaVisualizer } from "@/registry/forma-visualizer/FormaVisualizer";
import styles from "./interaction-demo.module.css";

export function FormaVisualizerDemo({ full = false }: { full?: boolean }) {
  return <div className={full ? styles.full : styles.preview}>
    <FormaVisualizer />
  </div>;
}
