"use client";

import { useState } from "react";
import { CdCollection, cdAlbums, type CdFinish, type CdLayout } from "@/registry/cd-collection/CdCollection";
import { DemoPanel, DemoRange, DemoSelect, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./cd-collection-demo.module.css";

const layoutOptions: { value: CdLayout; label: string }[] = [
  { value: "skewed", label: "Skewed" },
  { value: "wave", label: "Wave" },
  { value: "shelf", label: "Shelf" },
  { value: "arc", label: "Arc" },
];

const albumOptions = [
  { value: "collection", label: "Collection" },
  ...cdAlbums.map(album => ({ value: album.id, label: album.title })),
];

const finishOptions: { value: CdFinish; label: string }[] = [
  { value: "clear", label: "Clear acrylic" },
  { value: "smoke", label: "Smoked acrylic" },
  { value: "frost", label: "Frosted acrylic" },
];

const backgroundOptions = [
  { value: "#000000", label: "Black" },
  { value: "#171719", label: "Charcoal" },
  { value: "#171b20", label: "Blue black" },
];

const previewAlbums = cdAlbums.map(album => ({
  ...album,
  cover: new URL(album.cover).pathname,
  ...(album.disc ? { disc: new URL(album.disc).pathname } : {}),
}));

/** Modulo controls for the reconstructed CD case scene. */
export function CdCollectionDemo() {
  const [layout, setLayout] = useState<CdLayout>("skewed");
  const [selectedAlbum, setSelectedAlbum] = useState("collection");
  const [caseCount, setCaseCount] = useState(8);
  const [lidAngle, setLidAngle] = useState(0);
  const [finish, setFinish] = useState<CdFinish>("clear");
  const [lightPower, setLightPower] = useState(1);
  const [wear, setWear] = useState(0.45);
  const [autoRotate, setAutoRotate] = useState(false);
  const [background, setBackground] = useState(backgroundOptions[0].value);
  const [reducedMotion, setReducedMotion] = useState<boolean | undefined>();

  function selectAlbum(id: string) {
    if (id !== "collection") {
      const index = cdAlbums.findIndex(album => album.id === id);
      if (index >= 0) setCaseCount(value => Math.max(value, index + 1));
    }
    setSelectedAlbum(id);
    setLidAngle(0);
  }

  function runDemo() {
    setLayout("arc");
    setCaseCount(8);
    setSelectedAlbum("kid-a");
    setLidAngle(142);
    setAutoRotate(true);
  }

  function resetDemo() {
    setLayout("skewed");
    setSelectedAlbum("collection");
    setCaseCount(8);
    setLidAngle(0);
    setFinish("clear");
    setLightPower(1);
    setWear(0.45);
    setAutoRotate(false);
    setBackground(backgroundOptions[0].value);
    setReducedMotion(undefined);
  }

  const menu = [
    { kind: "action", label: "Reset", onClick: resetDemo },
    { kind: "toggle", label: "Auto rotate", checked: autoRotate, onCheckedChange: setAutoRotate },
    { kind: "toggle", label: "Reduce motion", checked: reducedMotion ?? false, onCheckedChange: setReducedMotion },
  ] satisfies DemoMenuEntry[];

  return <>
    <DemoSurface className={styles.preview} label="Interactive CD collection preview" menu={menu}>
      <CdCollection
        albums={previewAlbums}
        layout={layout}
        onLayoutChange={setLayout}
        caseCount={caseCount}
        selectedAlbumId={selectedAlbum === "collection" ? null : selectedAlbum}
        onSelectedAlbumChange={id => setSelectedAlbum(id ?? "collection")}
        lidAngle={lidAngle}
        onLidAngleChange={setLidAngle}
        finish={finish}
        lightPower={lightPower}
        wear={wear}
        autoRotate={autoRotate}
        background={background}
        reducedMotion={reducedMotion}
      />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={runDemo} onReset={resetDemo}>
      <DemoSelect label="Layout" value={layout} options={layoutOptions} onValueChange={setLayout} />
      <DemoSelect label="Album" value={selectedAlbum} options={albumOptions} onValueChange={selectAlbum} />
      <DemoRange label="Cases" min={4} max={8} step={1} value={caseCount} onValueChange={value => setCaseCount(Math.round(value))} format={value => String(Math.round(value))} />
      <DemoRange label="Lid angle" min={0} max={180} step={1} value={lidAngle} onValueChange={setLidAngle} format={value => `${Math.round(value)}°`} disabled={selectedAlbum === "collection"} />
      <DemoSelect label="Plastic finish" value={finish} options={finishOptions} onValueChange={setFinish} />
      <DemoRange label="Studio light" min={0.55} max={1.45} step={0.05} value={lightPower} onValueChange={setLightPower} format={value => value.toFixed(2)} />
      <DemoRange label="Surface wear" min={0} max={1} step={0.05} value={wear} onValueChange={setWear} format={value => `${Math.round(value * 100)}%`} />
      <DemoToggle label="Auto rotate" checked={autoRotate} onCheckedChange={setAutoRotate} />
      <DemoSelect label="Background" value={background} options={backgroundOptions} onValueChange={setBackground} />
      <DemoToggle label="Reduce motion" checked={reducedMotion ?? false} onCheckedChange={setReducedMotion} />
    </DemoPanel>
  </>;
}
