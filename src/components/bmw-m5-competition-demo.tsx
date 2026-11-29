"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { cameras, doorNames, standardEquipment, type Door, type Edition, type Equipment } from "@/registry/bmw-m5-competition/vehicle";
import { DemoPanel, DemoSelect, DemoSurface, DemoToggle } from "./demo-controls";
import styles from "./porsche-gt3rs-demo.module.css";

const BMWM5Competition = dynamic(() => import("@/registry/bmw-m5-competition/BMWM5Competition").then(module => module.BMWM5Competition), { ssr: false });
const doorLabels: Record<Door, string> = { FrontRight: "Driver door", FrontLeft: "Front passenger door", RearRight: "Right rear door", RearLeft: "Left rear door" };
const options = <T extends string>(items: readonly T[]) => items.map(value => ({ value, label: value }));
const colors = [{ value: "", label: "Original finish" }, { value: "#234670", label: "Blue" }, { value: "#90332d", label: "Red" }, { value: "#dddcd4", label: "White" }];

export function BMWM5CompetitionDemo() {
  const [edition, setEdition] = useState<Edition>("green");
  const [equipment, setEquipment] = useState<Equipment>(standardEquipment);
  const [version, setVersion] = useState(0);
  const [tab, setTab] = useState<"Finishes" | "Body" | "Cabin">("Finishes");
  function change<K extends keyof Equipment>(key: K, value: Equipment[K]) {
    setEquipment(previous => ({ ...previous, [key]: value }));
  }
  function selectEdition(value: Edition) {
    setEdition(value);
    change("paint", undefined);
  }
  function reset() {
    setEdition("green"); setEquipment(standardEquipment); setTab("Finishes"); setVersion(v => v + 1);
  }
  const menu = [{ kind: "action" as const, label: "Reset studio", onClick: reset }];
  return <div className={styles.demo}>
    <DemoSurface label="M5 Competition studio" className={styles.scene} menu={menu}>
      <BMWM5Competition key={edition + version} src={`/artwork/bmw-m5-competition-${edition}.glb`} edition={edition} equipment={equipment} />
    </DemoSurface>
    <div className={styles.controls}><DemoPanel menu={menu} onReset={reset} onReplay={() => setVersion(v => v + 1)}>
      <DemoSelect label="Model" value={edition} options={[{ value: "green", label: "Metallic green" }, { value: "black", label: "Matte black" }]} onValueChange={selectEdition} />
      <DemoSelect label="Camera" value={equipment.view} options={options(cameras)} onValueChange={value => change("view", value)} />
      <DemoSelect label="Controls" value={tab} options={options(["Finishes", "Body", "Cabin"] as const)} onValueChange={setTab} />
      {tab === "Finishes" && <>
        <DemoSelect label="Paint" value={equipment.paint ?? ""} options={colors} onValueChange={value => change("paint", value || undefined)} />
        <DemoSelect label="Rims" value={equipment.rims} options={options(["Double spoke", "Radial"] as const)} onValueChange={value => change("rims", value)} />
        <DemoSelect label="Wheel finish" value={equipment.finish} options={options(["Factory", "Black", "Silver", "Bronze"] as const)} onValueChange={value => change("finish", value)} />
        <DemoSelect label="Spoiler" value={equipment.spoiler} options={options(["Lip", "Carbon", "None"] as const)} onValueChange={value => change("spoiler", value)} />
      </>}
      {tab === "Body" && <>
        <DemoToggle label="Headlights" checked={equipment.lights} onCheckedChange={value => change("lights", value)} />
        {doorNames.map(door => <DemoToggle key={door} label={doorLabels[door]} checked={equipment.doors.includes(door)} onCheckedChange={open => setEquipment(previous => ({
          ...previous, doors: open ? [...previous.doors, door] : previous.doors.filter(item => item !== door),
        }))} />)}
        <DemoToggle label="Bonnet" checked={equipment.hood ?? false} onCheckedChange={value => change("hood", value)} />
        <DemoToggle label="Trunk" checked={equipment.trunk} onCheckedChange={value => change("trunk", value)} />
      </>}
      {tab === "Cabin" && <>
        <DemoToggle label="Show driver" checked={equipment.driver} onCheckedChange={value => change("driver", value)} />
        <DemoToggle label="Driver’s-eye view" checked={equipment.view === "Driver"} onCheckedChange={inside => change("view", inside ? "Driver" : "Front")} />
      </>}
    </DemoPanel></div>
  </div>;
}
