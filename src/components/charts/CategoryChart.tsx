import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Pizza", value: 40 },
  { name: "Fast Food", value: 25 },
  { name: "Pasta", value: 20 },
  { name: "Beverages", value: 15 },
];

const COLORS = [
  "#2E7D32",
  "#6B7280",
  "#9CA3AF",
  "#D1D5DB",
];

function CategoryChart() {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={100}
          label
        >
          {data.map((_, index) => (
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default CategoryChart;