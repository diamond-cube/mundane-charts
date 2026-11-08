import React, { useState } from "react";

interface PieChartProps {
  data: number[];
  title?: string;
  labels?: string[];
  colors?: string[];
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

const DEFAULT_COLORS = [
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

export default function PieChart({
  data,
  title,
  labels,
  colors = DEFAULT_COLORS,
  size = 200,
  style,
  className,
}: PieChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // Negative / non-finite values can't be drawn as slices, so treat them as 0.
  const values = data.map((value) => (Number.isFinite(value) && value > 0 ? value : 0));
  const total = values.reduce((a, b) => a + b, 0);
  const radius = size / 2 - 1;
  const center = radius;

  // An SVG arc whose start and end points coincide is not drawn,
  // so a full circle is built from two half-circle arcs.
  const fullCirclePath = [
    `M ${center - radius} ${center}`,
    `A ${radius} ${radius} 0 1 1 ${center + radius} ${center}`,
    `A ${radius} ${radius} 0 1 1 ${center - radius} ${center}`,
    "Z",
  ].join(" ");

  const resolvedColors =
    colors.length < data.length
      ? [
          ...colors,
          ...Array.from(
            { length: data.length - colors.length },
            (_, i) => `hsl(${(i * 360) / data.length}, 70%, 55%)`,
          ),
        ]
      : colors;

  let cumulative = 0;

  const slices = values.map((value, i) => {
    if (value === 0) return null;

    const startAngle = (cumulative / total) * 2 * Math.PI;
    cumulative += value;
    const endAngle = (cumulative / total) * 2 * Math.PI;

    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    const x1 = center + radius * Math.cos(startAngle);
    const y1 = center + radius * Math.sin(startAngle);
    const x2 = center + radius * Math.cos(endAngle);
    const y2 = center + radius * Math.sin(endAngle);

    const pathData =
      value === total
        ? fullCirclePath
        : [
            `M ${center} ${center}`,
            `L ${x1} ${y1}`,
            `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
            "Z",
          ].join(" ");

    return (
      <path
        key={i}
        d={pathData}
        fill={resolvedColors[i]}
        stroke="#fff"
        strokeWidth="1"
        style={{
          transition: "opacity 0.2s ease",
          opacity: hovered === null || hovered === i ? 1 : 0.4,
          cursor: "pointer",
        }}
        onMouseMove={(e) => {
          setHovered(i);
          setTooltipPos({ x: e.clientX, y: e.clientY });
        }}
        onMouseLeave={() => setHovered(null)}
      />
    );
  });

  const hoveredValue = hovered === null ? undefined : data[hovered];
  const hoveredLabel = hovered === null ? undefined : labels?.[hovered];

  const defaultContainerStyle: React.CSSProperties = {
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "system-ui, sans-serif",
    position: "relative",
  };

  return (
    <div className={className} style={{ ...defaultContainerStyle, ...style }}>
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
        {total > 0 ? (
          slices
        ) : (
          // Empty state: nothing to plot, show a faint placeholder circle.
          <path d={fullCirclePath} fill="currentColor" fillOpacity={0.1} />
        )}
      </svg>

      {title && <h3 style={{ marginTop: "1rem" }}>{title}</h3>}

      {hoveredValue !== undefined && total > 0 && (
        <div
          key={hovered}
          style={{
            position: "fixed",
            top: tooltipPos.y - 40,
            left: tooltipPos.x,
            transform: "translate(-50%, -100%)",
            background: "rgba(0, 0, 0, 0.8)",
            color: "#fff",
            padding: "0.4rem 0.6rem",
            borderRadius: "0.4rem",
            fontSize: "0.8rem",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          {hoveredLabel ? `${hoveredLabel}: ` : ""}
          {hoveredValue} ({((hoveredValue / total) * 100).toFixed(1)}%)
        </div>
      )}
    </div>
  );
}
