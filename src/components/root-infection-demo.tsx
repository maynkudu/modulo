"use client";

import { CursorCorruption } from "@/registry/root-infection/CursorCorruption";
import { useSoundSettings } from "@/lib/interface-sounds";
import styles from "./root-infection-demo.module.css";

export function RootInfectionDemo({ full = false }: { full?: boolean }) {
  const sound = useSoundSettings();
  return <section className={full ? styles.full : styles.preview} aria-label="Cursor Corruption preview">
    <CursorCorruption volume={.85 * sound.volume} enableAudio={sound.enabled} className={styles.experience} />
  </section>;
}
