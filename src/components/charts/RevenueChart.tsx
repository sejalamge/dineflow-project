import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", revenue: 12000 },
  { day: "Tue", revenue: 18000 },
  { day: "Wed", revenue: 15000 },
  { day: "Thu", revenue: 24000 },
  { day: "Fri", revenue: 27000 },
  { day: "Sat", revenue: 34000 },
  { day: "Sun", revenue: 29000 },
];

function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data}>
        <CartesianGrid stroke="#E5E7EB" />

        <XAxis dataKey="day" />

        <YAxis />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#2E7D32"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default RevenueChart;