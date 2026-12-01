"use client";

import { useEffect, useRef, useState } from "react";
import {
  createNismoScene,
  type NismoView,
  type NismoLayer,
  type NismoInputState,
} from "@/registry/nissan-gtr-r35/nismo-scene";
import { DemoPanel, DemoRange, DemoSelect, DemoToggle } from "./demo-controls";
import styles from "./nissan-gtr-r35-demo.module.css";

const views = [
  { value: "assembly", label: "Assembly" },
  { value: "underbody", label: "Underside" },
  { value: "front", label: "Front" },
  { value: "rear", label: "Rear" },
  { value: "side", label: "Side" },
] satisfies readonly { value: NismoView; label: string }[];

const layerControls = [
  { layer: "base", label: "Base structure" },
  { layer: "chassis", label: "Unibody structure" },
  { layer: "engine", label: "VR38DETT engine" },
  { layer: "wheels", label: "Wheels and brakes" },
  { layer: "drivetrain", label: "Drivetrain and exhaust" },
  { layer: "suspension", label: "Front suspension" },
  { layer: "rearSuspension", label: "Rear suspension" },
  { layer: "covers", label: "Aero covers" },
] satisfies readonly { layer: NismoLayer; label: string }[];
const initialLayers: Record<NismoLayer, boolean> = {
  base: true,
  chassis: true,
  engine: true,
  wheels: true,
  drivetrain: true,
  suspension: true,
  rearSuspension: true,
  covers: false,
};

type SceneStatus = { kind: "loading" } | { kind: "ready" } | { kind: "error"; message: string };

export function NissanGTRR35Demo() {
  const container = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createNismoScene> | null>(null);
  const [status, setStatus] = useState<SceneStatus>({ kind: "loading" });
  const [view, setView] = useState<NismoView>("assembly");
  const [layers, setLayers] = useState(initialLayers);
  const [rolling, setRolling] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [steering, setSteering] = useState(0);
  const [inputState, setInputState] = useState<NismoInputState>({ kind: "idle" });
  const drive = inputState.kind === "captured" ? inputState : null;

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      scene.current = createNismoScene(element, {
        assetUrl: "/artwork/nissan-gtr-r35.glb",
        onReady: () => { if (active) setStatus({ kind: "ready" }); },
        onError: (error) => { if (active) setStatus({ kind: "error", message: error.message }); },
        onControlsChange: (state) => { if (active) setInputState(state); },
      });
    }).catch((cause: unknown) => {
      if (!active) return;
      const message = cause instanceof Error ? cause.message : "The vehicle could not load.";
      setStatus({ kind: "error", message });
    });
    return () => {
      active = false;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => { scene.current?.setView(view); }, [view]);
  useEffect(() => { scene.current?.setSteering(steering); }, [steering]);
  useEffect(() => { scene.current?.setWheelsRolling(rolling); }, [rolling]);
  useEffect(() => { scene.current?.setWheelSpeed(speed); }, [speed]);
  useEffect(() => {
    for (const { layer } of layerControls) scene.current?.setLayer(layer, layers[layer]);
  }, [layers]);
  function reset() {
    scene.current?.releaseControls();
    setView("assembly");
    setLayers(initialLayers);
    setRolling(false);
    setSpeed(1);
    setSteering(0);
    scene.current?.setView("assembly");
  }

  return <div className={styles.demo} data-nismo-state={status.kind} data-nismo-input={inputState.kind}>
    <div className={styles.scene} aria-busy={status.kind === "loading"}>
      <div ref={container} className={styles.stage} />
      {status.kind !== "ready" && <p className={styles.status} role="status">
        {status.kind === "loading" ? "Loading Building a Car" : `The model could not load. ${status.message}`}
      </p>}
      {status.kind === "ready" && <p className={styles.inputHint} role="status" data-active={inputState.kind !== "idle"}>
        {inputState.kind === "error" ? inputState.message : drive
          ? "Mouse captured. W/S accelerate or reverse. A/D steer. Esc releases the mouse."
          : "Click to control the car. Use W/S for wheel speed, A/D to steer, and the mouse to look. Esc releases the mouse."}
      </p>}
    </div>
    <DemoPanel
      onReplay={() => scene.current?.setView(view)}
      onReset={reset}
      replayDisabled={status.kind !== "ready"}
      menu={[{ kind: "action", label: "Reset camera", onClick: () => scene.current?.setView(view) }]}
    >
      <fieldset className={styles.fields} disabled={status.kind !== "ready" || drive !== null} aria-label="Building a Car controls">
        <DemoSelect label="Camera" value={view} options={views} onValueChange={setView} />
        <DemoRange label="Steering" value={drive?.steering ?? steering} min={-1} max={1} step={0.01} onValueChange={setSteering}
          format={value => value < -0.01 ? "Right" : value > 0.01 ? "Left" : "Center"} />
        <DemoToggle label="Rotate wheels" checked={drive ? drive.speed !== 0 : rolling} onCheckedChange={setRolling} />
        <DemoRange label="Speed" value={drive?.speed ?? speed} min={-2} max={2} step={0.1} onValueChange={setSpeed}
          format={value => `${value.toFixed(1)} m/s`} />
        {layerControls.map(({ layer, label }) => <DemoToggle
          key={layer} label={label} checked={layers[layer]}
          onCheckedChange={visible => setLayers(current => ({ ...current, [layer]: visible }))}
        />)}
      </fieldset>
    </DemoPanel>
  </div>;
}
