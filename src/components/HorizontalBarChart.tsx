import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Card } from "@/components/ui/card";

interface HorizontalBarChartProps {
  data: { name: string; value: number }[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-4 py-2 shadow-lg">
        <p className="font-semibold text-sm text-foreground">
          {payload[0].payload.name}
        </p>
        <p className="text-brand-amber font-bold">
          {payload[0].value} demandas
        </p>
      </div>
    );
  }
  return null;
};

const HorizontalBarChart = ({ data }: HorizontalBarChartProps) => {
  const top10 = data.slice(0, 5);

  return (
    <Card className="p-6 rounded-xl shadow-sm border-0 animate-fade-in bg-card">
      <h3 className="font-semibold text-lg mb-4 text-foreground">
        Top 5 Estruturas Envolvidas
      </h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={top10}
          layout="vertical"
          margin={{ left: 0, right: 0, top: 5, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(0 0% 90%)"
            horizontal={false}
          />
          <XAxis type="number" tick={{ fontSize: 12, fill: "#6b7280" }} />
          <YAxis
            type="category"
            dataKey="name"
            width={130}
            tick={{ fontSize: 11, fill: "#6b7280" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="value"
            fill="#fca311"
            radius={[0, 6, 6, 0]}
            barSize={24}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default HorizontalBarChart;
