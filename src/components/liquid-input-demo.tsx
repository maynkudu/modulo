"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LiquidInput } from "@/registry/liquid-input/LiquidInput";
import { liquidMotionNames, type LiquidEffect } from "@/registry/liquid-input/liquid-morph";
import { DemoPanel, DemoRange, DemoSelect, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./liquid-input-demo.module.css";
import "./liquid-input-fonts.css";

const effectOptions: { value: LiquidEffect; label: string }[] = [
  { value: "fluid", label: liquidMotionNames.fluid },
  { value: "ribbon", label: liquidMotionNames.ribbon },
  { value: "elastic", label: liquidMotionNames.elastic },
  { value: "ghost", label: liquidMotionNames.ghost },
  { value: "droplet", label: liquidMotionNames.droplet },
];

const fontOptions: { value: string; label: string; style: CSSProperties }[] = [
  { value: "dynapuff", label: "DynaPuff", style: { fontFamily: '"ModuloLiquidDynaPuff", sans-serif' } },
  { value: "bungee-shade", label: "Bungee Shade", style: { fontFamily: '"ModuloLiquidBungeeShade", sans-serif' } },
  { value: "rubik-glitch", label: "Rubik Glitch", style: { fontFamily: '"ModuloLiquidRubikGlitch", sans-serif' } },
  { value: "jacquard-12", label: "Jacquard 12", style: { fontFamily: '"ModuloLiquidJacquard12", serif' } },
  { value: "monoton", label: "Monoton", style: { fontFamily: '"ModuloLiquidMonoton", monospace' } },
];

const replaySteps = [
  { value: "", inputType: "deleteContentBackward", wait: 300 },
  ...Array.from("liquid ink", (_, index) => ({ value: "liquid ink".slice(0, index + 1), inputType: "insertText", wait: 180 })),
  ...["liquid in", "liquid i", "liquid "].map(value => ({ value, inputType: "deleteContentBackward", wait: 190 })),
  ...Array.from("motion", (_, index) => ({ value: "liquid " + "motion".slice(0, index + 1), inputType: "insertText", wait: 85 })),
];

export function LiquidInputDemo() {
  const input = useRef<HTMLInputElement>(null);
  const replayTimer = useRef<number | null>(null);
  const [font, setFont] = useState(fontOptions[0]);
  const [effect, setEffect] = useState<LiquidEffect>("ghost");
  const [viscosity, setViscosity] = useState(0.65);
  const [motion, setMotion] = useState(true);
  const [light, setLight] = useState(false);
  const [value, setValue] = useState("");
  const [replaying, setReplaying] = useState(false);

  useEffect(() => () => {
    if (replayTimer.current !== null) window.clearTimeout(replayTimer.current);
  }, []);

  function stopReplay() {
    if (replayTimer.current !== null) window.clearTimeout(replayTimer.current);
    replayTimer.current = null;
    setReplaying(false);
  }

  function replay() {
    stopReplay();
    const field = input.current;
    if (!field) return;

    field.focus();
    setReplaying(true);
    let index = 0;

    const next = () => {
      const step = replaySteps[index++];
      if (!step) {
        replayTimer.current = null;
        setReplaying(false);
        return;
      }

      field.setRangeText(step.value, 0, field.value.length, "end");
      field.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: step.inputType }));
      replayTimer.current = window.setTimeout(next, step.wait);
    };

    next();
  }

  function changeEffect(value: LiquidEffect) {
    stopReplay();
    setEffect(value);
  }

  function changeFont(value: string) {
    const next = fontOptions.find(option => option.value === value);
    if (!next) return;
    stopReplay();
    setFont(next);
  }

  function changeViscosity(value: number) {
    stopReplay();
    setViscosity(value);
  }

  function changeMotion(value: boolean) {
    stopReplay();
    setMotion(value);
  }

  function changeLight(value: boolean) {
    stopReplay();
    setLight(value);
  }

  function reset() {
    stopReplay();
    setValue("");
    setFont(fontOptions[0]);
    setEffect("ghost");
    setViscosity(0.65);
    setMotion(true);
    setLight(false);
  }

  const menu = [
    { kind: "action", label: replaying ? "Cancel replay" : "Replay", onClick: replaying ? stopReplay : replay },
    { kind: "action", label: "Reset", onClick: reset },
    { kind: "toggle", label: "Liquid motion", checked: motion, onCheckedChange: changeMotion },
    { kind: "toggle", label: "Light surface", checked: light, onCheckedChange: changeLight },
  ] satisfies DemoMenuEntry[];

  return <>
    <DemoSurface className={styles.artwork} label="Liquid input preview" menu={menu}>
      <div
        className={styles.stage}
        data-light={light}
        onBeforeInputCapture={stopReplay}
        onKeyDownCapture={stopReplay}
        onPointerDownCapture={stopReplay}
        onPasteCapture={stopReplay}
        onCompositionStartCapture={stopReplay}
        onInputCapture={event => { if (event.nativeEvent.isTrusted) stopReplay(); }}
      >
        <div className={styles.content}>
          <LiquidInput
            ref={input}
            aria-label="Type something"
            autoComplete="off"
            placeholder="Type something"
            style={font.style}
            value={value}
            onChange={event => setValue(event.currentTarget.value)}
            containerClassName={styles.heroField}
            maxLength={160}
            viscosity={viscosity}
            effect={effect}
            motion={motion ? "auto" : "off"}
          />
        </div>
      </div>
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset} replayDisabled={replaying}>
      <DemoSelect label="Effect" value={effect} options={effectOptions} onValueChange={changeEffect} />
      <DemoSelect label="Font" value={font.value} options={fontOptions} onValueChange={changeFont} />
      <DemoRange label="Viscosity" min={0} max={1} step={0.05} value={viscosity} onValueChange={changeViscosity} format={value => `${Math.round(value * 100)}%`} />
      <div className={styles.toggles}>
        <DemoToggle label="Liquid motion" checked={motion} onCheckedChange={changeMotion} />
        <DemoToggle label="Light surface" checked={light} onCheckedChange={changeLight} />
      </div>
    </DemoPanel>
  </>;
}
