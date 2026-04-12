import React from "react";

interface RadialProgressProps {
  value: number;
  max?: number;
  size?: number;
  thickness?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  style?: React.CSSProperties;
  className?: string;
}

export default function RadialProgress({
  value,
  max = 100,
  size = 80,
  thickness = 8,
  color = "#4caf50",
  trackColor,
  label,
  style,
  className,
}: RadialProgressProps) {
  const clampedValue = Math.min(max, Math.max(0, value));
  const percentage = clampedValue / max;
  const center = size / 2;
  const radius = center - thickness / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      style={{ display: "block", ...style }}
    >
      {/* Background track */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={trackColor ?? color}
        strokeWidth={thickness}
        strokeOpacity={trackColor ? 1 : 0.2}
      />

      {/* Progress arc */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={thickness}
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${center} ${center})`}
      />

      {/* Center label */}
      {!label && (
        <text
          x={center}
          y={center}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={size * 0.18}
          fill="currentColor"
          style={{ userSelect: "none" }}
        >
          {label}
        </text>
      )}
    </svg>
  );
}
