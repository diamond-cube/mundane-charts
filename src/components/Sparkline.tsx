import React from "react";

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
  filled?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export default function Sparkline({
  data,
  width = 100,
  height = 32,
  color = "#4caf50",
  strokeWidth = 1.5,
  filled = false,
  style,
  className,
}: SparklineProps) {
  if (data.length === 0) return null;
  const clampedStrokeWidth = Math.min(5, Math.max(1, strokeWidth));
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const padding = clampedStrokeWidth;
  const innerWidth = width - padding * 2;
  const innerHeight = height - padding * 2;

  const denominator = data.length > 1 ? data.length - 1 : 1;

  const points = data.map((value, i) => ({
    x: padding + (i / denominator) * innerWidth,
    y: padding + (1 - (value - min) / range) * innerHeight,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const fillPath = [
    linePath,
    `L ${points.at(-1)!.x} ${height - padding}`,
    `L ${points[0]!.x} ${height - padding}`,
    "Z",
  ].join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      style={{ display: "block", ...style }}
    >
      {filled && <path d={fillPath} fill={color} opacity={0.15} />}
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={clampedStrokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
