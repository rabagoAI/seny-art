"use client";
import { useEffect, useRef } from "react";

const HEART = [
  [0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

export default function HamaGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cells: { el: HTMLDivElement; active: number }[] = [];

    for (let r = 0; r < 14; r++) {
      for (let c = 0; c < 14; c++) {
        const cell = document.createElement("div");
        cell.className = "hama-cell";
        cell.style.animationDelay = (r * 14 + c) * 0.005 + "s";
        grid.appendChild(cell);
        cells.push({ el: cell, active: HEART[r][c] });
      }
    }

    const timer = setTimeout(() => {
      const activeIndices = cells
        .map((c, i) => (c.active ? i : -1))
        .filter((i) => i >= 0);

      activeIndices.forEach((idx, order) => {
        setTimeout(() => {
          const colorClass = order % 3 === 1 ? "active-c" : "active-m";
          cells[idx].el.classList.add(colorClass);
        }, order * 40);
      });
    }, 400);

    return () => {
      clearTimeout(timer);
      while (grid.firstChild) grid.removeChild(grid.firstChild);
    };
  }, []);

  return (
    <div
      ref={gridRef}
      className="mb-12"
      style={{
        width: "clamp(180px, 40vw, 280px)",
        height: "clamp(180px, 40vw, 280px)",
        display: "grid",
        gridTemplateColumns: "repeat(14, 1fr)",
        gridTemplateRows: "repeat(14, 1fr)",
        gap: "2px",
        animation: "fadeSlideUp 0.8s ease 0.3s both",
      }}
    />
  );
}
