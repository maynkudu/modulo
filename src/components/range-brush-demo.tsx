"use client";

import { useMemo, useState } from "react";
import { RangeBrush, type RangeBrushPoint, type RangeBrushSelection } from "@/registry/range-brush/RangeBrush";
import styles from "./range-brush-demo.module.css";

const xDomain = [5.5, 13.5] as const;
const yDomain = [60, 240] as const;
const initialSelection: RangeBrushSelection = { xMin: 7.5, xMax: 9.5, yMin: 90, yMax: 185 };
const cases = ["Downside", "Base", "Upside"] as const;
type ValuationCase = (typeof cases)[number];

const offsets: Record<ValuationCase, number> = {
  Downside: -20,
  Base: 0,
  Upside: 22,
};

function seeded(index: number) {
  const value = Math.sin(index * 78.233 + 13.57) * 43758.5453;
  return value - Math.floor(value);
}

function makePoints(valuationCase: ValuationCase): RangeBrushPoint[] {
  const result: RangeBrushPoint[] = [];
  for (let column = 0; column < 54; column += 1) {
    const x = xDomain[0] + ((xDomain[1] - xDomain[0]) * column) / 53;
    const center = 212 - (x - xDomain[0]) * 15.2 + offsets[valuationCase] + Math.sin(column * 0.22) * 3.2;
    for (let row = 0; row < 12; row += 1) {
      const id = column * 12 + row;
      const spread = (seeded(id + 1) - 0.5) * (23 + column / 4);
      const y = Math.max(yDomain[0] + 1, Math.min(yDomain[1] - 1, center + spread));
      result.push({ id, x, y });
    }
  }
  return result;
}

function formatRate(value: number) {
  return `${value.toFixed(1)}%`;
}

function formatMoney(value: number) {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}

export function RangeBrushDemo() {
  const [valuationCase, setValuationCase] = useState<ValuationCase>("Base");
  const points = useMemo(() => makePoints(valuationCase), [valuationCase]);

  return <main className={styles.root}>
    <header className={styles.header}>
      <div className={styles.intro}>
        <h1>Valuation sensitivity</h1>
        <p>Illustrative model outcomes</p>
      </div>
      <div className={styles.caseControl}>
        <span>Case</span>
        <div className={styles.caseButtons} role="group" aria-label="Valuation case">
          {cases.map(option => <button
            key={option}
            type="button"
            aria-pressed={valuationCase === option}
            onClick={() => setValuationCase(option)}
          >{option}</button>)}
        </div>
      </div>
    </header>

    <RangeBrush
      points={points}
      xDomain={xDomain}
      yDomain={yDomain}
      xLabel="Discount rate (WACC)"
      yLabel="Value per share"
      formatX={formatRate}
      formatY={formatMoney}
      ariaLabel="Illustrative value per share by discount rate"
      initialSelection={initialSelection}
    />
  </main>;
}
