import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card } from "@/components/ui/card";

const COLORS = [
  "#fca311",
  "#14213d",
  "#2d8a9e",
  "#d4a017",
  "#1e3a5f",
  "#c17c74",
  "#e5a800",
  "#5a8a5c",
  "#8b6f5e",
  "#6c5ce7",
];

interface DonutChartProps {
  data: { name: string; value: number }[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-4 py-2 shadow-lg">
        <p className="font-semibold text-sm text-foreground">
          {payload[0].name}
        </p>
        <p className="text-brand-amber font-bold">
          {payload[0].value} atendimentos
        </p>
      </div>
    );
  }
  return null;
};

const DonutChart = ({ data }: DonutChartProps) => {
  return (
    <Card className="p-6 rounded-xl shadow-sm border-0 animate-fade-in bg-card">
      <h3 className="font-semibold text-lg mb-4 text-foreground">
        Distribuição por Tipo
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="60%"
            outerRadius="80%"
            dataKey="value"
            paddingAngle={data.length <= 1 ? 0 : 3}
            stroke="none"
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            formatter={(value: string) => (
              <span className="text-sm text-muted-foreground">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default DonutChart;
