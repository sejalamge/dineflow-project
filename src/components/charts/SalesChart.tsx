import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { week: "Week 1", sales: 75 },
  { week: "Week 2", sales: 92 },
  { week: "Week 3", sales: 81 },
  { week: "Week 4", sales: 110 },
];

function SalesChart() {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data}>
        <XAxis dataKey="week" />

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="sales"
          fill="#2E7D32"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default SalesChart;