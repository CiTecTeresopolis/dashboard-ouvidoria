import { AtendimentoRow } from "@/types/dashboard";

export function parseCsv(text: string): AtendimentoRow[] {
  const lines = text.trim().split("\n");
  const rows: AtendimentoRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(";");
    if (cols.length >= 6 && cols[0].trim()) {
      rows.push({
        Dia: cols[0].trim(),
        Mes: cols[1].trim(),
        Assunto: cols[2].trim(),
        Tipo: cols[3].trim(),
        Canal: cols[4].trim(),
        OrgaoResponsavel: cols[5].trim(),
      });
    }
  }
  return rows;
}

export function countByField(data: AtendimentoRow[], field: keyof AtendimentoRow) {
  const counts: Record<string, number> = {};
  data.forEach((item) => {
    const key = item[field] || "Não Informado";
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getMonthlyEvolution(data: AtendimentoRow[]) {
  const monthOrder = ["Janeiro", "Fevereiro", "Março"];
  const counts: Record<string, number> = {};
  data.forEach((item) => {
    const m = item.Mes;
    counts[m] = (counts[m] || 0) + 1;
  });
  return monthOrder
    .filter((m) => counts[m])
    .map((m) => ({ name: m, atendimentos: counts[m] }));
}

export function calcVariation(current: number, previous: number): number {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}
