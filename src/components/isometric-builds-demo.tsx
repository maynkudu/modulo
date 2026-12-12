"use client";

import { useState } from "react";
import { IsometricBuilds, type IsometricPlayback, type IsometricScene } from "@/registry/isometric-builds/IsometricBuilds";
import { DemoPanel, DemoRange, DemoSelect, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./isometric-builds-demo.module.css";

const scenes = [
  { value: "watermill", label: "Watermill" },
  { value: "lighthouse", label: "Coastal lighthouse" },
  { value: "observatory", label: "Woodland observatory" },
] satisfies { value: IsometricScene; label: string }[];
const speeds = [{ value: "0.5", label: "0.5×" }, { value: "1", label: "1×" }, { value: "2", label: "2×" }];

export function IsometricBuildsDemo({ initialScene = "watermill" }: { initialScene?: IsometricScene }) {
  const [scene, setScene] = useState(initialScene);
  const [revision, setRevision] = useState(0);
  const [paused, setPaused] = useState<boolean>();
  const [speed, setSpeed] = useState("1");
  const [wind, setWind] = useState(true);
  const [water, setWater] = useState(true);
  const [mechanism, setMechanism] = useState(true);
  const [wildlife, setWildlife] = useState(true);
  const [seekTime, setSeekTime] = useState<number>();
  const [playback, setPlayback] = useState<IsometricPlayback>({ time: 0, duration: 24, playing: false });

  function replay() { setSeekTime(undefined); setPaused(undefined); setRevision(value => value + 1); }
  function changeScene(value: IsometricScene) { setScene(value); replay(); }
  function reset() { setScene(initialScene); setSpeed("1"); setWind(true); setWater(true); setMechanism(true); setWildlife(true); replay(); }
  function seek(value: number) { setPaused(true); setSeekTime(value); }
  const isPaused = paused ?? !playback.playing;
  const menu = [
    { kind: "action", label: "Replay", onClick: replay },
    { kind: "action", label: "Reset", onClick: reset },
    { kind: "toggle", label: "Pause", checked: isPaused, onCheckedChange: setPaused },
    { kind: "action", label: "Show completed scene", onClick: () => seek(playback.duration) },
  ] satisfies DemoMenuEntry[];

  return <div className={styles.demo}>
    <DemoSurface className={styles.artwork} label="Isometric builds preview" menu={menu}>
      <IsometricBuilds key={scene + revision} scene={scene} time={seekTime} paused={paused} speed={Number(speed)}
        wind={wind} water={water} mechanism={mechanism} wildlife={wildlife} onPlayback={setPlayback} />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset}>
      <DemoSelect label="Scene" value={scene} options={scenes} onValueChange={changeScene} />
      <DemoRange label="Timeline" min={0} max={playback.duration + 24} step={.02} value={playback.time}
        onValueChange={seek} format={value => value.toFixed(1) + " s"} />
      <DemoSelect label="Speed" value={speed} options={speeds} onValueChange={setSpeed} />
      <DemoToggle label="Pause" checked={isPaused} onCheckedChange={setPaused} />
      <DemoToggle label="Plants" checked={wind} onCheckedChange={setWind} />
      {scene !== "observatory" && <DemoToggle label="Water" checked={water} onCheckedChange={setWater} />}
      <DemoToggle label={scene === "watermill" ? "Waterwheel" : scene === "lighthouse" ? "Beacon" : "Dome and telescope"} checked={mechanism} onCheckedChange={setMechanism} />
      <DemoToggle label="Wildlife" checked={wildlife} onCheckedChange={setWildlife} />
    </DemoPanel>
  </div>;
}
