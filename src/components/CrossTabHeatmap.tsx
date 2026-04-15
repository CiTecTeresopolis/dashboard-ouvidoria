import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { AtendimentoRow } from "@/types/dashboard";

interface CrossTabHeatmapProps {
  data: AtendimentoRow[];
}

const CrossTabHeatmap = ({ data }: CrossTabHeatmapProps) => {
  const { matrix, tipos, canais, maxValue } = useMemo(() => {
    const counts: Record<string, Record<string, number>> = {};
    const tipoSet = new Set<string>();
    const canalSet = new Set<string>();

    data.forEach((row) => {
      const tipo = row.Tipo || "Não Informado";
      const canal = row.Canal || "Não Informado";
      tipoSet.add(tipo);
      canalSet.add(canal);
      if (!counts[tipo]) counts[tipo] = {};
      counts[tipo][canal] = (counts[tipo][canal] || 0) + 1;
    });

    const tipos = Array.from(tipoSet).sort();
    const canais = Array.from(canalSet).sort();
    let max = 0;
    tipos.forEach((t) => canais.forEach((c) => {
      const v = counts[t]?.[c] || 0;
      if (v > max) max = v;
    }));

    return { matrix: counts, tipos, canais, maxValue: max };
  }, [data]);

  const getOpacity = (value: number) => {
    if (maxValue === 0) return 0;
    return Math.max(0.08, value / maxValue);
  };

  return (
    <Card className="p-6 rounded-xl shadow-sm border-0 animate-fade-in bg-card overflow-x-auto">
      <h3 className="font-semibold text-lg mb-4 text-foreground">Tipo × Canal de Atendimento</h3>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left p-2 font-semibold text-muted-foreground">Tipo / Canal</th>
            {canais.map((canal) => (
              <th key={canal} className="p-2 text-center font-medium text-muted-foreground text-xs">
                {canal}
              </th>
            ))}
            <th className="p-2 text-center font-semibold text-muted-foreground">Total</th>
          </tr>
        </thead>
        <tbody>
          {tipos.map((tipo) => {
            const rowTotal = canais.reduce((sum, c) => sum + (matrix[tipo]?.[c] || 0), 0);
            return (
              <tr key={tipo} className="border-t border-border/50">
                <td className="p-2 font-medium text-foreground whitespace-nowrap">{tipo}</td>
                {canais.map((canal) => {
                  const value = matrix[tipo]?.[canal] || 0;
                  return (
                    <td key={canal} className="p-2 text-center">
                      <span
                        className="inline-flex items-center justify-center min-w-[2.5rem] rounded-md px-2 py-1 font-semibold text-xs"
                        style={{
                          backgroundColor: value > 0
                            ? `hsla(37, 97%, 54%, ${getOpacity(value)})`
                            : "transparent",
                          color: value > 0
                            ? getOpacity(value) > 0.5 ? "hsl(0, 0%, 0%)" : "hsl(var(--foreground))"
                            : "hsl(var(--muted-foreground))",
                        }}
                      >
                        {value || "—"}
                      </span>
                    </td>
                  );
                })}
                <td className="p-2 text-center font-bold text-foreground">{rowTotal}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
};

export default CrossTabHeatmap;
