"use client";

import { Circe } from "@/registry/circe/Circe";
import styles from "./circe-demo.module.css";

export function CirceDemo() {
  return <div className={styles.preview}><Circe /></div>;
}
