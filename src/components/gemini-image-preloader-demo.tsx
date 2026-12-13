"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ImagePreloader } from "@/registry/gemini-image-preloader/ImagePreloader";
import { DemoPanel, DemoSelect, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import { PreviewButton } from "./preview-controls";
import styles from "./gemini-image-preloader-demo.module.css";

const sample = "/artwork/gemini-image-preloader/avatar.jpg";
const broken = "data:image/png;base64,broken-image";
type Outcome = "loading" | "ready" | "error";

function subscribeMotion(notify: () => void) {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}
const getMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function GeminiImagePreloaderDemo() {
  const [request, setRequest] = useState<{ outcome: Outcome; revision: number }>({ outcome: "loading", revision: 0 });
  const systemReduced = useSyncExternalStore(subscribeMotion, getMotion, () => false);
  const [reducedMotion, setReducedMotion] = useState<boolean>();
  const input = useRef<HTMLInputElement>(null);
  const [upload, setUpload] = useState<{ url: string; name: string }>();
  useEffect(() => () => {
    if (upload) URL.revokeObjectURL(upload.url);
  }, [upload]);
  function show(outcome: Outcome) { setRequest(current => ({ outcome, revision: current.revision + 1 })); }
  function reset() { show("loading"); setUpload(undefined); setReducedMotion(undefined); }
  const menu = [
    { kind: "action", label: "Load image", onClick: () => show("ready") },
    { kind: "action", label: "Fail image", onClick: () => show("error") },
    { kind: "action", label: "Reset", onClick: reset },
  ] satisfies DemoMenuEntry[];

  return <>
    <DemoSurface className={styles.artwork} label="Gemini image preloader preview" menu={menu}>
      <ImagePreloader src={request.outcome === "ready" ? upload?.url ?? sample : request.outcome === "error" ? broken : undefined}
        requestKey={request.revision} alt={upload?.name ?? "An ink portrait of a person wearing glasses"} reducedMotion={reducedMotion} onRetry={() => show("ready")} />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={() => show("loading")} onReset={reset}>
      <DemoSelect label="Image request" value={request.outcome} options={[{ value: "loading", label: "Keep loading" }, { value: "ready", label: "Load image" }, { value: "error", label: "Fail image" }]} onValueChange={show} />
      <input ref={input} hidden type="file" accept="image/*" aria-label="Upload image" onChange={event => {
        const file = event.currentTarget.files?.[0];
        event.currentTarget.value = "";
        if (!file) return;
        setUpload({ url: URL.createObjectURL(file), name: file.name });
        show("ready");
      }} />
      <PreviewButton onClick={() => input.current?.click()}>Upload image</PreviewButton>
      {upload && <PreviewButton onClick={() => { setUpload(undefined); show("ready"); }}>Use default image</PreviewButton>}
      <DemoToggle label="Reduce motion" checked={reducedMotion ?? systemReduced} onCheckedChange={setReducedMotion} />
    </DemoPanel>
  </>;
}
