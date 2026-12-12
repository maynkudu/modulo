"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ThinkingState, type ThinkingStateView } from "@/registry/thinking-state/ThinkingState";
import { DemoPanel, DemoSelect, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./thinking-state-demo.module.css";

type Scenario = ThinkingStateView["kind"];

const scenarios: readonly {value: Scenario; label: string}[] = [
  {value: "replay", label: "Reference replay"},
  {value: "pending", label: "Pending"},
  {value: "success", label: "Success"},
  {value: "error", label: "Error"},
  {value: "cancelled", label: "Cancelled"},
];

function subscribeReducedMotion(notify: () => void) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Local demo fixture for Thinking State. It never calls a model or outside service. */
export function ThinkingStateDemo() {
  const [scenario, setScenario] = useState<Scenario>("replay");
  const [reducedMotion, setReducedMotion] = useState<boolean>();
  const systemReducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const requestId = useRef(0);
  const timer = useRef<number | null>(null);

  const clearRequest = useCallback(() => {
    requestId.current += 1;
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const simulateRequest = useCallback((outcome: "success" | "error" = "success") => {
    clearRequest();
    const currentRequest = requestId.current;
    setScenario("pending");
    timer.current = window.setTimeout(() => {
      if (requestId.current !== currentRequest) return;
      timer.current = null;
      setScenario(outcome);
    }, 450);
  }, [clearRequest]);

  const cancelRequest = useCallback(() => {
    clearRequest();
    setScenario("cancelled");
  }, [clearRequest]);

  const reset = useCallback(() => {
    clearRequest();
    setScenario("replay");
    setReducedMotion(undefined);
  }, [clearRequest]);

  useEffect(() => () => clearRequest(), [clearRequest]);

  const view = useMemo<ThinkingStateView>(() => {
    switch (scenario) {
      case "replay": return {kind: "replay"};
      case "pending": return {kind: "pending", title: "Load the reference", label: "Waiting for the source response..."};
      case "success": return {
        kind: "success",
        title: "Recommendation ready",
        elapsedMs: 450,
        answer: [
          "Take the Nightjet: Paris Est 19:58, Wien Hbf 9:50.",
          "A couchette for two is €129, less than a hotel night.",
          "Flying is only about an hour faster, door to door.",
        ],
        steps: [
          {title: "Requested the source", detail: "Local preview fixture"},
          {title: "Received the response", detail: "Simulated HTTP response"},
          {title: "Read the example", detail: "Pinned demonstration text"},
          {title: "Ready", detail: "No added display delay"},
        ],
      };
      case "error": return {kind: "error"};
      case "cancelled": return {kind: "cancelled"};
      default: {const exhaustive: never = scenario; return exhaustive;}
    }
  }, [scenario]);

  const selectScenario = useCallback((next: Scenario) => {
    clearRequest();
    setScenario(next);
  }, [clearRequest]);

  const menu = useMemo(() => [
    {kind: "action", label: "Replay reference", onClick: reset},
    {kind: "action", label: "Fetch source", onClick: () => simulateRequest("success")},
    {kind: "action", label: "Fail request", onClick: () => simulateRequest("error")},
    {kind: "action", label: "Cancel request", onClick: cancelRequest, disabled: scenario !== "pending"},
    {kind: "action", label: "Reset", onClick: reset},
  ] satisfies DemoMenuEntry[], [cancelRequest, reset, scenario, simulateRequest]);

  return <>
    <DemoSurface className={styles.artwork} label="Thinking State preview" menu={menu}>
      <ThinkingState view={view} reducedMotion={reducedMotion} onRetry={() => simulateRequest("success")} />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={() => simulateRequest("success")} onReset={reset}>
      <DemoSelect label="Scenario" value={scenario} options={scenarios} onValueChange={selectScenario} />
      <DemoToggle label="Reduce motion" checked={reducedMotion ?? systemReducedMotion} onCheckedChange={setReducedMotion} />
    </DemoPanel>
  </>;
}
