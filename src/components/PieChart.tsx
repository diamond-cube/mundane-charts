import React, { useState } from "react";

interface PieChartProps {
  data: number[];
  title?: string;
  labels?: string[];
  colors?: string[];
  size?: number;
}

export default function PieChart({
  data,
  title = "",
  labels,
  colors = [
    "#ee6055",
    "#60d394",
    "#aaf683",
    "#ffd97d",
    "#ff9b85",
    "#5aa9e6",
    "#ffe45e",
    "#4caf50",
    "#ff9800",
    "#2196f3",
    "#f44336",
  ],
  size = 200,
}: PieChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const total = data.reduce((a, b) => a + b, 0);
  const radius = size / 2 - 1;
  const center = radius;
  let cumulative = 0;

  const slices = data.map((value, i) => {
    const startAngle = (cumulative / total) * 2 * Math.PI;
    cumulative += value;
    const endAngle = (cumulative / total) * 2 * Math.PI;

    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    const x1 = center + radius * Math.cos(startAngle);
    const y1 = center + radius * Math.sin(startAngle);
    const x2 = center + radius * Math.cos(endAngle);
    const y2 = center + radius * Math.sin(endAngle);

    const pathData = [
      `M ${center} ${center}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
      "Z",
    ].join(" ");

    const defaultColors = [
      "#ee6055",
      "#60d394",
      "#aaf683",
      "#ffd97d",
      "#ff9b85",
      "#5aa9e6",
      "#ffe45e",
      "#4caf50",
      "#ff9800",
      "#2196f3",
      "#f44336",
    ];

    const calculatedColors = !colors
      ? defaultColors
      : colors.length < data.length
      ? [
          ...colors,
          ...Array.from(
            { length: data.length - colors.length },
            (_, i) => `hsl(${(i * 360) / data.length}, 70%, 55%)`
          ),
        ]
      : colors;

    return (
      <path
        key={i}
        d={pathData}
        fill={calculatedColors[i]}
        stroke="#fff"
        strokeWidth="1"
        onMouseMove={(e) => {
          setHovered(i);
          setTooltipPos({ x: e.clientX, y: e.clientY });
        }}
        onMouseLeave={() => setHovered(null)}
      ></path>
    );
  });

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "system-ui, sans-serif",
        position: "relative",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`-1 -1 ${size + 2} ${size + 2}`}
        style={{
          cursor: "pointer",
          transform: "rotate(-90deg)",
          transition: "all 0.2s ease",
        }}
      >
        {slices}
      </svg>

      {title && <h3 style={{ marginTop: "1rem" }}>{title}</h3>}

      {hovered !== null && labels && data[hovered] !== undefined && (
        <div
          key={hovered}
          style={{
            position: "fixed",
            top: tooltipPos.y - 40,
            left: tooltipPos.x,
            transform: "translate(-50%, -100%) scale(1)",
            background: "rgba(0, 0, 0, 0.8)",
            color: "#fff",
            padding: "0.4rem 0.6rem",
            borderRadius: "0.4rem",
            fontSize: "0.8rem",
            pointerEvents: "none",
            opacity: 1,
            transition: "opacity 0.25s ease, transform 0.25s ease",
            animation: "popIn 0.2s ease",
            whiteSpace: "nowrap",
          }}
        >
          {labels[hovered]}: {data[hovered]} ({((data[hovered] / total) * 100).toFixed(1)}%)
        </div>
      )}
    </div>
  );
}
