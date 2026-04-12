# mundane-charts

A lightweight, easy-to-use React charts library. No complex configuration, no bloat, just drop in a component and go.

[![npm version](https://img.shields.io/npm/v/mundane-charts)](https://www.npmjs.com/package/mundane-charts)
[![npm downloads](https://img.shields.io/npm/dm/mundane-charts)](https://www.npmjs.com/package/mundane-charts)
[![license](https://img.shields.io/npm/l/mundane-charts)](./LICENSE)

---

## Installation

```bash
npm install mundane-charts
```

---

## Components

- [BarChart](#barchart)
- [PieChart](#piechart)
- [DonutChart](#donutchart)
- [Sparkline](#sparkline)
- [RadialProgress](#radialprogress)

---

## BarChart

```tsx
import { BarChart } from "mundane-charts";

<BarChart
  data={[30, 50, 20, 80, 60]}
  labels={["Mon", "Tue", "Wed", "Thu", "Fri"]}
  title="Weekly Activity"
/>;
```

| Prop             | Type            | Default   | Required | Description               |
| ---------------- | --------------- | --------- | -------- | ------------------------- |
| `data`           | `number[]`      | —         | Yes      | Array of values to plot   |
| `labels`         | `string[]`      | —         | —        | Labels for each bar       |
| `title`          | `string`        | —         | —        | Chart title               |
| `barColor`       | `string`        | `#4caf50` | —        | Bar fill color            |
| `barWidth`       | `number`        | `30`      | —        | Width of each bar in px   |
| `height`         | `number`        | `150`     | —        | Chart height in px        |
| `gap`            | `number`        | `10`      | —        | Gap between bars in px    |
| `labelMaxLength` | `number`        | `10`      | —        | Truncates long labels     |
| `style`          | `CSSProperties` | —         | —        | Container style overrides |
| `className`      | `string`        | —         | —        | Container class name      |

---

## PieChart

```tsx
import { PieChart } from "mundane-charts";

<PieChart
  data={[40, 30, 20, 10]}
  labels={["React", "Vue", "Angular", "Other"]}
  title="Framework Usage"
/>;
```

| Prop        | Type            | Default          | Required | Description                   |
| ----------- | --------------- | ---------------- | -------- | ----------------------------- |
| `data`      | `number[]`      | —                | Yes      | Array of values               |
| `labels`    | `string[]`      | —                | —        | Tooltip labels for each slice |
| `title`     | `string`        | —                | —        | Chart title                   |
| `colors`    | `string[]`      | built-in palette | —        | Slice colors                  |
| `size`      | `number`        | `200`            | —        | Diameter in px                |
| `style`     | `CSSProperties` | —                | —        | Container style overrides     |
| `className` | `string`        | —                | —        | Container class name          |

---

## DonutChart

```tsx
import { DonutChart } from "mundane-charts";

<DonutChart
  data={[40, 30, 20, 10]}
  labels={["React", "Vue", "Angular", "Other"]}
  thickness={0.4}
/>;
```

| Prop        | Type            | Default          | Required | Description                                     |
| ----------- | --------------- | ---------------- | -------- | ----------------------------------------------- |
| `data`      | `number[]`      | —                | Yes      | Array of values                                 |
| `labels`    | `string[]`      | —                | —        | Tooltip labels for each slice                   |
| `title`     | `string`        | —                | —        | Chart title                                     |
| `colors`    | `string[]`      | built-in palette | —        | Slice colors                                    |
| `size`      | `number`        | `200`            | —        | Diameter in px                                  |
| `thickness` | `number`        | `0.4`            | —        | Ring thickness, clamped between `0.1` and `0.6` |
| `style`     | `CSSProperties` | —                | —        | Container style overrides                       |
| `className` | `string`        | —                | —        | Container class name                            |

---

## Sparkline

```tsx
import { Sparkline } from "mundane-charts";

<Sparkline data={[3, 7, 2, 9, 4, 6]} color="#4caf50" filled={true} />;
```

| Prop          | Type            | Default   | Required | Description                                       |
| ------------- | --------------- | --------- | -------- | ------------------------------------------------- |
| `data`        | `number[]`      | —         | Yes      | Array of values to plot                           |
| `width`       | `number`        | `100`     | —        | Width of the sparkline in px                      |
| `height`      | `number`        | `32`      | —        | Height of the sparkline in px                     |
| `color`       | `string`        | `#4caf50` | —        | Line color                                        |
| `strokeWidth` | `number`        | `1.5`     | —        | Line thickness in px, clamped between `1` and `5` |
| `filled`      | `boolean`       | `false`   | —        | Fills the area under the line with a faded color  |
| `style`       | `CSSProperties` | —         | —        | Container style overrides                         |
| `className`   | `string`        | —         | —        | Container class name                              |

---

## RadialProgress

```tsx
import { RadialProgress } from "mundane-charts";

<RadialProgress value={80} color="steelblue" />;
```

| Prop         | Type            | Default   | Required | Description                                               |
| ------------ | --------------- | --------- | -------- | --------------------------------------------------------- |
| `value`      | `number`        | —         | Yes      | Current progress value                                    |
| `max`        | `number`        | `100`     | —        | Maximum progress value                                    |
| `size`       | `number`        | `80`      | —        | Diameter of the circle in px                              |
| `thickness`  | `number`        | `8`       | —        | Thickness of the progress ring in px                      |
| `color`      | `string`        | `#4caf50` | —        | Progress arc color                                        |
| `trackColor` | `string`        | —         | —        | Background ring color, defaults to `color` at 20% opacity |
| `label`      | `string`        | —         | —        | Text displayed in the center of the ring                  |
| `style`      | `CSSProperties` | —         | —        | Container style overrides                                 |
| `className`  | `string`        | —         | —        | Container class name                                      |

---

## License

MIT
