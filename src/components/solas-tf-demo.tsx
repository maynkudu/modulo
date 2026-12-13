"use client";

import { useId, useRef, useState } from "react";
import { SolasSpecimen } from "@/registry/solas-tf/web/SolasSpecimen";
import { DemoPanel, DemoRange, DemoSurface, type DemoMenuEntry } from "./demo-controls";
import styles from "./solas-tf-demo.module.css";

export function SolasTFDemo() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("solas");
  const [rhythm, setRhythm] = useState(100);
  const supported = /^[\x20-\x7e\u20f0\u2726]*$/.test(text);

  function reset() { setText("solas"); setRhythm(100); }
  function insertStar() {
    const field = input.current;
    const start = field?.selectionStart ?? text.length;
    const end = field?.selectionEnd ?? start;
    setText(text.slice(0, start) + "*" + text.slice(end));
    requestAnimationFrame(() => { field?.focus(); field?.setSelectionRange(start + 1, start + 1); });
  }
  const menu = [
    { kind: "action", label: "Insert star", onClick: insertStar },
    { kind: "action", label: "Show wordmark", onClick: () => setText("may*nkudu") },
    { kind: "action", label: "Reset specimen", onClick: reset },
  ] satisfies DemoMenuEntry[];

  return <>
    <DemoSurface className={styles.surface} label="Solas TF font specimen" menu={menu}>
      <div className={styles.lettering}><SolasSpecimen text={text} rhythm={rhythm} /></div>
      <div className={styles.alphabet} aria-label="Lowercase, uppercase and numbers">
        <p>abcdefghijklmnopqrstuvwxyz</p><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p><p>0123456789</p>
      </div>
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={() => setRhythm(value => value === 100 ? 0 : 100)} onReset={reset}>
      <label className={styles.field} htmlFor={id}>Text
        <input ref={input} id={id} value={text} maxLength={80} spellCheck={false} autoComplete="off"
          onChange={event => setText(event.currentTarget.value)} aria-describedby={`${id}-help`} />
      </label>
      <button className={styles.insert} type="button" onClick={insertStar}>Insert star at cursor</button>
      <p className={styles.help} id={`${id}-help`}>{supported ? "The star sits above the text without adding space." : "This font supports English letters, numbers, punctuation and the star."}</p>
      <DemoRange label="Rhythm" min={0} max={100} value={rhythm} onValueChange={setRhythm} />
      <button className={styles.insert} type="button" onClick={() => setText("may*nkudu")}>Show wordmark</button>
    </DemoPanel>
  </>;
}
