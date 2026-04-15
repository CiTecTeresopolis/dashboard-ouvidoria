import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ExternalLink } from "lucide-react";
import { TRIMESTRE_OPTIONS } from "@/types/dashboard";

interface DashboardHeaderProps {
  selectedTrimestre: string;
  onTrimestreChange: (value: string) => void;
}

const DashboardHeader = ({
  selectedTrimestre,
  onTrimestreChange,
}: DashboardHeaderProps) => {
  return (
    <header className="bg-brand-navy px-6 py-4 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-3">
        <div className="w-[100px] h-[100px] rounded-lg bg-brand-amber flex items-center justify-center font-bold text-brand-black text-lg">
          <img src="/logo.svg" alt="Logo" className="w-[80px] h-[80px]" />
        </div>
        <div>
          <h1 className="text-brand-white font-semibold text-lg leading-tight">
            Atendimentos da Ouvidoria Municipal
          </h1>
          <p className="text-brand-gray text-xs">Prefeitura de Teresópolis</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <a
          href="https://dados.teresopolis.rj.gov.br/dataset/atendimentos-da-ouvidoria-municipal"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-brand-gray hover:text-brand-amber transition-colors text-sm"
        >
          <ExternalLink size={14} />
          <span className="hidden sm:inline">Base de Dados</span>
        </a>
        <Select value={selectedTrimestre} onValueChange={onTrimestreChange}>
          <SelectTrigger className="w-[220px] bg-brand-white/10 border-brand-white/20 text-brand-white">
            <SelectValue placeholder="Selecione o trimestre" />
          </SelectTrigger>
          <SelectContent>
            {TRIMESTRE_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </header>
  );
};

export default DashboardHeader;
