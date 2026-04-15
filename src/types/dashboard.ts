export interface AtendimentoRow {
  Dia: string;
  Mes: string;
  Assunto: string;
  Tipo: string;
  Canal: string;
  OrgaoResponsavel: string;
}

export interface TrimestreOption {
  value: string;
  label: string;
  file: string;
}

export const TRIMESTRE_OPTIONS: TrimestreOption[] = [
  { value: "1-2026", label: "1º Trimestre 2026", file: "/data/atendimentos-1-trimestre-2026.csv" },
  { value: "2-2026", label: "2º Trimestre 2026", file: "" },
];
