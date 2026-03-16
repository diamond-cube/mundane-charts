import React from "react";

interface BarChartProps {
  data: number[];
  title?: string;
  labels?: string[];
  barColor?: string;
  barWidth?: number;
  height?: number;
  gap?: number;
  labelMaxLength?: number;
  style?: React.CSSProperties;
  className?: string;
}

export default function BarChart({
  data,
  title,
  labels,
  height = 150,
  barColor = "#4caf50",
  barWidth = 30,
  gap = 10,
  labelMaxLength = 10,
  style,
  className,
}: BarChartProps) {
  const maxValue = Math.max(...data, 1);

  const layout = {
    top: 20,
    bottom: 25,
  };

  const chartWidth = data.length * (barWidth + gap);

  const truncateLabel = (label: string) => {
    if (label.length <= labelMaxLength) return label;
    return label.slice(0, labelMaxLength) + "...";
  };

  const defaultContainerStyle: React.CSSProperties = {
    fontFamily: "system-ui, Arial, sans-serif",
    padding: "1.5rem",
    textAlign: "center",
    width: "100%",
  };

  return (
    <div className={className} style={{ ...defaultContainerStyle, ...style }}>
      {title && <h3 style={{ marginBottom: "40px", color: "currentColor" }}>{title}</h3>}

      <svg
        viewBox={`0 0 ${chartWidth} ${height + layout.top + layout.bottom}`}
        width="100%"
        height="auto"
      >
        {data.map((value, index) => {
          const barHeight = (value / maxValue) * height;

          const x = index * (barWidth + gap);
          const y = height - barHeight + layout.top;

          const label = labels?.[index];
          const displayLabel = label ? truncateLabel(label) : "";

          const tooltip = label ? `${label}\nValue: ${value}` : `Value: ${value}`;

          return (
            <g key={index}>
              {/* Value above bar */}
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
              >
                {value}
              </text>

              {/* Bar */}
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={barColor}
                rx={4}
                style={{ cursor: "pointer" }}
              >
                <title>{tooltip}</title>
              </rect>

              {/* Label below */}
              {label && (
                <text
                  x={x + barWidth / 2}
                  y={height + layout.top + 15}
                  textAnchor="middle"
                  fontSize="10"
                  fill="currentColor"
                >
                  {displayLabel}
                  <title>{label}</title>
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
