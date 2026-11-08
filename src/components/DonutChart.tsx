import React, { useState } from "react";

interface DonutChartProps {
  data: number[];
  title?: string;
  labels?: string[];
  colors?: string[];
  size?: number;
  thickness?: number;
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

export default function DonutChart({
  data,
  title,
  labels,
  colors = DEFAULT_COLORS,
  size = 200,
  thickness = 0.4,
  style,
  className,
}: DonutChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const clampedThickness = Math.min(0.6, Math.max(0.1, thickness));
  // Negative / non-finite values can't be drawn as slices, so treat them as 0.
  const values = data.map((value) => (Number.isFinite(value) && value > 0 ? value : 0));
  const total = values.reduce((a, b) => a + b, 0);
  const outerRadius = size / 2 - 1;
  const innerRadius = outerRadius * (1 - clampedThickness);
  const center = outerRadius;

  // An SVG arc whose start and end points coincide is not drawn, so a full
  // ring is built from two full circles (each made of two half-circle arcs);
  // the even-odd fill rule cuts the inner circle out of the outer one.
  const circlePath = (r: number) =>
    [
      `M ${center - r} ${center}`,
      `A ${r} ${r} 0 1 1 ${center + r} ${center}`,
      `A ${r} ${r} 0 1 1 ${center - r} ${center}`,
      "Z",
    ].join(" ");
  const fullRingPath = `${circlePath(outerRadius)} ${circlePath(innerRadius)}`;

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

    // Outer arc points
    const ox1 = center + outerRadius * Math.cos(startAngle);
    const oy1 = center + outerRadius * Math.sin(startAngle);
    const ox2 = center + outerRadius * Math.cos(endAngle);
    const oy2 = center + outerRadius * Math.sin(endAngle);

    // Inner arc points
    const ix1 = center + innerRadius * Math.cos(endAngle);
    const iy1 = center + innerRadius * Math.sin(endAngle);
    const ix2 = center + innerRadius * Math.cos(startAngle);
    const iy2 = center + innerRadius * Math.sin(startAngle);

    const pathData =
      value === total
        ? fullRingPath
        : [
            `M ${ox1} ${oy1}`,
            `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${ox2} ${oy2}`,
            `L ${ix1} ${iy1}`,
            `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix2} ${iy2}`,
            "Z",
          ].join(" ");

    return (
      <path
        key={i}
        d={pathData}
        fill={resolvedColors[i]}
        fillRule="evenodd"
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
          transform: "rotate(-90deg)",
          transition: "all 0.2s ease",
        }}
      >
        {total > 0 ? (
          slices
        ) : (
          // Empty state: nothing to plot, show a faint placeholder ring.
          <path d={fullRingPath} fill="currentColor" fillOpacity={0.1} fillRule="evenodd" />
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
