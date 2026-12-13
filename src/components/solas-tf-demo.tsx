"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SolasSpecimen } from "@/registry/solas-tf/web/SolasSpecimen";
import { DemoPanel, DemoRange, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./solas-tf-demo.module.css";

export function SolasTFDemo() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("bijou");
  const [rhythm, setRhythm] = useState(100);
  const [animation, setAnimation] = useState<"idle" | "playing" | "paused">("idle");
  const [reducedMotion, setReducedMotion] = useState(false);
  const supported = /^[\x20-\x7e\u20f0\u2726]*$/.test(text);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) setAnimation("idle");
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  function reset() { setText("bijou"); setRhythm(100); setAnimation("idle"); }
  function replay() {
    if (reducedMotion) return;
    setAnimation("idle");
    requestAnimationFrame(() => setAnimation("playing"));
  }
  function toggleAnimation(checked: boolean) {
    if (reducedMotion) return;
    setAnimation(checked ? "playing" : "idle");
  }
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
    { kind: "toggle", label: "Animate sun and moon", checked: animation !== "idle", disabled: reducedMotion, onCheckedChange: toggleAnimation },
    { kind: "action", label: "Reset specimen", onClick: reset },
  ] satisfies DemoMenuEntry[];

  return <>
    <DemoSurface className={styles.surface} label="Solas TF font specimen" menu={menu}>
      <div className={styles.lettering}><SolasSpecimen text={text} rhythm={rhythm} animation={animation} /></div>
      <div className={styles.alphabet} aria-label="Lowercase, uppercase and numbers">
        <p>abcdefghijklmnopqrstuvwxyz</p><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p><p>0123456789</p>
      </div>
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset} replayDisabled={reducedMotion}>
      <label className={styles.field} htmlFor={id}>Text
        <input ref={input} id={id} value={text} maxLength={80} spellCheck={false} autoComplete="off"
          onChange={event => setText(event.currentTarget.value)} aria-describedby={`${id}-help`} />
      </label>
      <button className={styles.insert} type="button" onClick={insertStar}>Insert star at cursor</button>
      <p className={styles.help} id={`${id}-help`}>{supported ? "The sun and tilted crescent move along the Rhythm axis." : "This font supports English letters, numbers, punctuation and the star."}</p>
      <DemoRange label="Rhythm" min={0} max={100} value={rhythm} onValueChange={value => { setAnimation("idle"); setRhythm(value); }} />
      <DemoToggle label="Animate sun and moon" checked={animation !== "idle"} disabled={reducedMotion} onCheckedChange={toggleAnimation} />
      <button className={styles.insert} type="button" onClick={() => setText("may*nkudu")}>Show wordmark</button>
    </DemoPanel>
  </>;
}
