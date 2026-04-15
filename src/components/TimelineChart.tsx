import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from "recharts";
import { Card } from "@/components/ui/card";

interface TimelineChartProps {
  data: { name: string; atendimentos: number }[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-4 py-2 shadow-lg">
        <p className="font-semibold text-sm text-foreground">{payload[0].payload.name}</p>
        <p className="text-brand-amber font-bold">{payload[0].value} atendimentos</p>
      </div>
    );
  }
  return null;
};

const TimelineChart = ({ data }: TimelineChartProps) => {
  return (
    <Card className="p-6 rounded-xl shadow-sm border-0 animate-fade-in bg-card">
      <h3 className="font-semibold text-lg mb-4 text-foreground">Evolução Mensal de Atendimentos</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <defs>
            <linearGradient id="colorAtendimentos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fca311" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#fca311" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6b7280" }} />
          <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="atendimentos"
            stroke="#fca311"
            strokeWidth={3}
            fill="url(#colorAtendimentos)"
            dot={{ fill: "#14213d", stroke: "#fca311", strokeWidth: 2, r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default TimelineChart;
