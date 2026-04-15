import { useMemo, useState } from "react";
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
import { AtendimentoRow } from "@/types/dashboard";

interface TopAssuntosPorTipoProps {
  data: AtendimentoRow[];
}

const COLORS: Record<string, string> = {
  Reclamação: "#fca311",
  Denúncia: "#e74c3c",
  Solicitação: "#2d8a9e",
  Elogio: "#5a8a5c",
  Sugestão: "#6c5ce7",
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-4 py-2 shadow-lg">
        <p className="font-semibold text-sm text-foreground">
          {payload[0].payload.name}
        </p>
        <p className="text-brand-amber font-bold">
          {payload[0].value} ocorrências
        </p>
      </div>
    );
  }
  return null;
};

const TopAssuntosPorTipo = ({ data }: TopAssuntosPorTipoProps) => {
  const tipos = useMemo(() => {
    const set = new Set<string>();
    data.forEach((r) => {
      if (r.Tipo) set.add(r.Tipo);
    });
    return Array.from(set).sort();
  }, [data]);

  const [selectedTipo, setSelectedTipo] = useState<string>("");

  const activeTipo = selectedTipo || tipos[0] || "";

  const chartData = useMemo(() => {
    const counts: Record<string, number> = {};
    data
      .filter((r) => r.Tipo === activeTipo)
      .forEach((r) => {
        const key = r.Assunto || "Não Informado";
        counts[key] = (counts[key] || 0) + 1;
      });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [data, activeTipo]);

  const barColor = COLORS[activeTipo] || "#fca311";

  return (
    <Card className="p-6 rounded-xl shadow-sm border-0 animate-fade-in bg-card">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
        <h3 className="font-semibold text-lg text-foreground">
          Top Assuntos por Tipo
        </h3>
        <div className="flex gap-2 flex-wrap">
          {tipos.map((tipo) => (
            <button
              key={tipo}
              onClick={() => setSelectedTipo(tipo)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                activeTipo === tipo
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {tipo}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ left: 20, right: 30, top: 5, bottom: 5 }}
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
            width={180}
            tick={{ fontSize: 11, fill: "#6b7280" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="value"
            fill={barColor}
            radius={[0, 6, 6, 0]}
            barSize={22}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default TopAssuntosPorTipo;
