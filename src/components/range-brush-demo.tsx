"use client";

import { useMemo, useState } from "react";
import { RangeBrush, type RangeBrushPoint } from "@/registry/range-brush/RangeBrush";
import styles from "./range-brush-demo.module.css";

const xDomain = [7, 11] as const;
const yDomain = [40, 200] as const;
const cases = ["Downside", "Base", "Upside"] as const;
type ValuationCase = (typeof cases)[number];
type DcfPoint = RangeBrushPoint;
type CurveAnchor = readonly [wacc: number, value: number];

const scenarios: Record<ValuationCase, { growth: number; value: number; upside: number; curve: readonly CurveAnchor[] }> = {
  Downside: {
    growth: 3,
    value: 81.92,
    upside: 37,
    curve: [[7, 116], [7.5, 103], [8, 93], [8.5, 86], [9, 81.92], [9.5, 78], [10, 72], [10.25, 63], [10.5, 51], [10.75, 43], [11, 40]],
  },
  Base: {
    growth: 6.4,
    value: 105.77,
    upside: 76.9,
    curve: [[7, 153], [7.5, 140], [8, 127], [8.5, 115], [9, 105.77], [9.5, 99], [10, 87], [10.25, 74], [10.5, 53], [10.75, 45], [11, 40]],
  },
  Upside: {
    growth: 9,
    value: 124.02,
    upside: 107.5,
    curve: [[7, 179], [7.5, 161], [8, 146], [8.5, 132], [9, 124.02], [9.5, 116], [10, 100], [10.25, 84], [10.5, 62], [10.75, 48], [11, 40]],
  },
};

function seeded(index: number) {
  const value = Math.sin(index * 78.233 + 13.57) * 43758.5453;
  return value - Math.floor(value);
}

function curveValue(wacc: number, anchors: readonly CurveAnchor[]) {
  const rightIndex = anchors.findIndex(([anchorWacc]) => anchorWacc >= wacc);
  if (rightIndex === -1) return anchors[anchors.length - 1][1];
  if (rightIndex === 0) return anchors[0][1];
  const [leftWacc, leftValue] = anchors[rightIndex - 1];
  const [rightWacc, rightValue] = anchors[rightIndex];
  const progress = (wacc - leftWacc) / (rightWacc - leftWacc);
  return leftValue + (rightValue - leftValue) * progress;
}

function makePoints(valuationCase: ValuationCase): DcfPoint[] {
  const result: DcfPoint[] = [];
  const { curve } = scenarios[valuationCase];
  const columns = 110;
  const rowsPerColumn = 30;
  const xStep = (xDomain[1] - xDomain[0]) / columns;

  for (let column = 0; column <= columns; column += 1) {
    const x = xDomain[0] + ((xDomain[1] - xDomain[0]) * column) / columns;
    const center = curveValue(x, curve);
    const comparisonOffset = 21 * ((xDomain[1] - x) / (xDomain[1] - xDomain[0])) ** 1.1;
    result.push({ id: `primary-curve-${column}`, x, y: center, series: "primary", curve: true });
    result.push({ id: `comparison-curve-${column}`, x, y: center + comparisonOffset, series: "comparison", curve: true });

    for (let row = 0; row < rowsPerColumn; row += 1) {
      const id = `${valuationCase}-${column}-${row}`;
      const seed = column * rowsPerColumn + row + (valuationCase === "Base" ? 1 : valuationCase === "Downside" ? 4000 : 8000);
      const random = seeded(seed);
      const xJitter = (seeded(seed + 12000) - 0.5) * xStep * 0.88;
      const isComparison = row >= 23;
      const comparisonValue = center + comparisonOffset;
      const spreadPosition = 0.12 + seeded(seed + 24000) ** 0.58 * 0.88;
      const value = isComparison
        ? center + (comparisonValue - center) * spreadPosition
        : yDomain[0] + (center - yDomain[0]) * spreadPosition;
      result.push({
        id,
        x: Math.max(xDomain[0], Math.min(xDomain[1], x + xJitter)),
        y: Math.max(yDomain[0] + 0.25, Math.min(yDomain[1] - 0.25, value)),
        series: isComparison ? "comparison" : "primary",
        intensity: isComparison
          ? 0.14 + random * 0.2
          : 0.14 + ((value - yDomain[0]) / Math.max(1, center - yDomain[0])) * 0.78,
      });
    }
  }

  return result;
}

function formatRate(value: number) {
  return `${(Math.round(value * 10) / 10).toFixed(1)}%`;
}

function formatAxisRate(value: number) {
  return `${Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1)}%`;
}

function formatAxisValue(value: number) {
  return `$${Math.round(value)}`;
}

export function RangeBrushDemo() {
  const [valuationCase, setValuationCase] = useState<ValuationCase>("Base");
  const points = useMemo(() => makePoints(valuationCase), [valuationCase]);
  const scenario = scenarios[valuationCase];
  const metrics = [
    { label: "WACC", value: "9.0%" },
    { label: "Growth", value: `${scenario.growth.toFixed(1)}%` },
    { label: `${valuationCase} value`, value: `$${scenario.value.toFixed(2)}` },
    { label: "Upside", value: `+${scenario.upside.toFixed(1)}%` },
  ];

  return <section className={styles.root} aria-label="Shopify DCF particle chart">
    <div className={styles.card}>
      <header className={styles.header}>
        <div className={styles.identity}>
          <svg className={styles.logo} viewBox="0 0 56 56" aria-hidden="true">
            <rect className={styles.logoTile} width="56" height="56" rx="11" />
            <g transform="translate(7 4) scale(1.3)">
              <path className={styles.logoHandle} d="M10.5 10.4V8a5.5 5.5 0 0 1 11 0v2.4" />
              <path className={styles.logoBag} d="M6.2 10.2h19.6l1.7 21H4.5l1.7-21Z" />
              <text className={styles.logoLetter} x="16" y="25" textAnchor="middle">S</text>
            </g>
          </svg>
          <div className={styles.titleBlock}>
            <h1>Shopify DCF</h1>
            <p>Value per share by WACC · Version 5</p>
          </div>
        </div>
        <div className={styles.caseButtons} role="group" aria-label="Valuation scenario">
          {cases.map(option => <button
            key={option}
            type="button"
            aria-pressed={valuationCase === option}
            onClick={() => setValuationCase(option)}
          >{option}</button>)}
        </div>
      </header>

      <RangeBrush
        key={valuationCase}
        points={points}
        xDomain={xDomain}
        yDomain={yDomain}
        xLabel="WACC"
        yLabel="Value per share"
        formatX={formatRate}
        formatAxisX={formatAxisRate}
        formatY={formatAxisValue}
        zoomYTicks={[180, 142, 129, 43, 23]}
        ariaLabel="Value per share by weighted average cost of capital. Drag across the plot to filter outcomes and zoom into the selected range. Press Home or Escape to reset."
        initialSelection={null}
      />

      <div className={styles.metrics} aria-label="Selected scenario metrics">
        {metrics.map(metric => <div className={styles.metric} key={metric.label}>
          <span>{metric.label}</span>
          <strong>{metric.value}</strong>
        </div>)}
      </div>
    </div>
  </section>;
}
