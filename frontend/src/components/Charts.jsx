
import React from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

const COLORS = ["#39D98A", "#E9C46A", "#F07878"];

export function SentimentChart({ data }) {
  return (
    <div className="donut-chart">

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={68}
            outerRadius={88}
            paddingAngle={5}
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              background: "#14231b",
              border: "1px solid #294535",
              borderRadius: "10px",
              color: "#fff"
            }}
          />

        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}


export function PerformanceChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>

      <AreaChart data={data}>

        <defs>
          <linearGradient
            id="greenGradient"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor="#39D98A"
              stopOpacity={0.35}
            />

            <stop
              offset="95%"
              stopColor="#39D98A"
              stopOpacity={0}
            />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#25382c"
        />

        <XAxis
          dataKey="month"
          stroke="#899b90"
          tick={{ fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis
          stroke="#899b90"
          tick={{ fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip
          contentStyle={{
            background: "#14231b",
            border: "1px solid #294535",
            borderRadius: "10px",
            color: "#fff"
          }}
        />

        <Area
          type="monotone"
          dataKey="reviews"
          stroke="#39D98A"
          strokeWidth={2.5}
          fill="url(#greenGradient)"
        />

      </AreaChart>

    </ResponsiveContainer>
  );
}
