import { useState, useEffect, useMemo } from "react";
import { FileText, Users, MessageSquare } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import DashboardFooter from "@/components/DashboardFooter";
import KpiCard from "@/components/KpiCard";
import DonutChart from "@/components/DonutChart";
import HorizontalBarChart from "@/components/HorizontalBarChart";
import TimelineChart from "@/components/TimelineChart";
import CrossTabHeatmap from "@/components/CrossTabHeatmap";
import TopAssuntosPorTipo from "@/components/TopAssuntosPorTipo";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { TRIMESTRE_OPTIONS, AtendimentoRow } from "@/types/dashboard";
import {
  parseCsv,
  countByField,
  getMonthlyEvolution,
  calcVariation,
} from "@/lib/dataUtils";
import IntersectionMatrix from "../components/IntersectionMatrix";

const SIMULATED_PREVIOUS = 2200;

const Index = () => {
  const [selectedTrimestre, setSelectedTrimestre] = useState("1-2026");
  const [data, setData] = useState<AtendimentoRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const option = TRIMESTRE_OPTIONS.find((o) => o.value === selectedTrimestre);
    if (!option?.file) {
      // Simulate empty data for future trimesters
      setLoading(true);
      setTimeout(() => {
        setData([]);
        setLoading(false);
      }, 1200);
      return;
    }

    setLoading(true);
    fetch(option.file)
      .then((res) => res.text())
      .then((text) => {
        const rows = parseCsv(text);
        setTimeout(() => {
          setData(rows);
          setLoading(false);
        }, 600);
      })
      .catch(() => {
        setData([]);
        setLoading(false);
      });
  }, [selectedTrimestre]);

  const tipoData = useMemo(() => countByField(data, "Tipo"), [data]);
  const orgaoData = useMemo(
    () => countByField(data, "OrgaoResponsavel"),
    [data],
  );
  const canalData = useMemo(() => countByField(data, "Canal"), [data]);
  const monthlyData = useMemo(() => getMonthlyEvolution(data), [data]);

  const total = data.length;
  const variation = calcVariation(total, SIMULATED_PREVIOUS);
  const uniqueOrgaos = new Set(data.map((d) => d.OrgaoResponsavel)).size;
  const topCanal = canalData[0]?.name || "—";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <DashboardHeader
        selectedTrimestre={selectedTrimestre}
        onTrimestreChange={setSelectedTrimestre}
      />

      <main className="flex-1 container max-w-7xl mx-auto px-4 py-6">
        {loading ? (
          <LoadingSkeleton />
        ) : data.length === 0 ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <FileText
                size={48}
                className="mx-auto text-muted-foreground mb-4"
              />
              <h2 className="text-xl font-semibold text-foreground">
                Dados não disponíveis
              </h2>
              <p className="text-muted-foreground mt-1">
                Os dados deste trimestre ainda não foram carregados.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <KpiCard
                title="Total de Demandas"
                value={total.toLocaleString("pt-BR")}
                // variation={variation}
                icon={<FileText size={24} className="text-brand-amber" />}
              />
              <KpiCard
                title="Estruturas Envolvidas"
                value={uniqueOrgaos}
                icon={<Users size={24} className="text-brand-amber" />}
              />
              <KpiCard
                title="Canal Mais Utilizado"
                value={topCanal}
                icon={<MessageSquare size={24} className="text-brand-amber" />}
              />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DonutChart data={tipoData} />
              <HorizontalBarChart data={orgaoData} />
            </div>

            {/* Chart Row 2 */}
            <TimelineChart data={monthlyData} />

            {/* Charts Row 3 — Correlational */}
            <CrossTabHeatmap data={data} />
            <TopAssuntosPorTipo data={data} />

            <IntersectionMatrix rawData={data} />
          </div>
        )}
      </main>

      <DashboardFooter />
    </div>
  );
};

export default Index;
