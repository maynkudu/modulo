"use client";

import { FloatingActionDock } from "@/registry/floating-action-dock/FloatingActionDock";
import styles from "./interaction-demo.module.css";

export function FloatingActionDockDemo({ full = false }: { full?: boolean }) {
  return <div className={full ? styles.full : styles.preview}>
    <FloatingActionDock />
  </div>;
}
