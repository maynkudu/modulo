"use client";

import { useState } from "react";
import styles from "./skill-detail.module.css";

export function SkillPrompt({ prompt }: { prompt: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Prompt copied. Attach the coast image when using it.");
    } catch {
      setStatus("Copy is unavailable. Select the prompt text to copy it.");
    }
  }

  return <div>
    <blockquote className={styles.prompt}>{prompt}</blockquote>
    <div className={styles.copyRow}>
      <button type="button" onClick={copy}>Copy example prompt</button>
      <p role="status">{status}</p>
    </div>
  </div>;
}
