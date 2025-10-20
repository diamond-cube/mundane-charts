import React from "react";

interface BarChartProps {
  data: number[];
  title?: string;
  labels?: string[];
  barColor?: string;
  barWidth?: number;
  height?: number;
  gap?: number;
}

export default function BarChart({
  data,
  title,
  labels,
  height = 150,
  barColor = "#4caf50",
  barWidth = 30,
  gap = 5,
}: BarChartProps) {
  const maxValue = Math.max(...data);

  return (
    <div
      style={{
        border: "1px solid lightgrey",
        borderRadius: "10px",
        fontFamily: "system-ui, Arial, sans-serif",
        padding: "1.5rem",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        textAlign: "center",
        background: "#fff",
        maxWidth: "800px",
        margin: "2rem auto",
      }}
    >
      {/* Title area */}
      <h3 style={{ color: "#333", marginBottom: "75px" }}>{title}</h3>

      {/* Chart container */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: "18px",
          height: `${height}px`,
          padding: "0.5rem 0",
          // borderBottom: "1px solid #ccc", // subtle axis line
        }}
      >
        {data.map((value, index) => {
          const barHeight = (value / maxValue) * height;
          return (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                width: "40px",
                textAlign: "center",
              }}
            >
              {/* Numeric value above the bar */}
              <span
                style={{
                  marginBottom: "3px",
                  fontSize: "0.8rem",
                  color: "#333",
                }}
              >
                {value}
              </span>

              {/* Bar itself */}
              <div
                style={{
                  height: `${barHeight}px`,
                  width: "100%",
                  backgroundColor: barColor,
                  transition: "height 0.3s ease",
                  borderRadius: "6px 6px 0 0",
                  border: "1px solid rgba(0,0,0,0.1)",
                }}
              ></div>

              {/* Label below the bar */}
              <span
                style={{
                  marginTop: "3px",
                  fontSize: "0.8rem",
                  color: "#555",
                  maxWidth: "50px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
                title={labels && labels[index]} // hover shows full name
              >
                {labels && labels[index]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
