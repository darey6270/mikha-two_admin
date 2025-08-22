import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

const data = [
  { category: "Inappropriate Messages", value: 90 },
  { category: "Fake Profile", value: 85 },
  { category: "Harassment", value: 80 },
  { category: "Spam", value: 75 },
];

const COLORS = ["#3b82f6", "#60a5fa", "#8b5cf6", "#14b8a6"];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black text-white text-sm px-2 py-1 rounded">
        {payload[0].payload.category}: {payload[0].value}%
      </div>
    );
  }
  return null;
};

const ReportCategoryChart = () => {
  return (
    <div className=" mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-2">Report Categories</h2>
      <p className="text-sm text-gray-600 mb-6">Types of reports submitted</p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 10, right: 40, left: 100, bottom: 10 }}
        >
          <XAxis
            type="number"
            domain={[0, 100]}
            tickFormatter={(val) => `${val}%`}
          />
          <YAxis type="category" dataKey="category" tick={{ fontSize: 14 }} />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "rgba(0,0,0,0.05)" }}
          />

          <Bar dataKey="value" barSize={30}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
            <LabelList
              dataKey="value"
              position="right"
              formatter={(val) => `${val}%`}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReportCategoryChart;
