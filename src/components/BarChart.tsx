import React from "react";

interface BarChartProps {
  data: number[];
  labels?: string[];
  barColor?: string;
  barWidth?: number;
  height?: number;
  gap?: number;
}

export default function BarChart({
  data,
  labels,
  height = 150,
  barColor = "#4caf50",
  barWidth = 30,
  gap = 5,
}: BarChartProps) {
  return (
    <div>
      {data.map((value, index) => (
        <div key={index}>{labels && <span>{labels[index]}</span>}</div>
      ))}
    </div>
  );
}
