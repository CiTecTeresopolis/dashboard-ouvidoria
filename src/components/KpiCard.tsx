import { TrendingUp, TrendingDown, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";

interface KpiCardProps {
  title: string;
  value: number | string;
  variation?: number;
  icon?: React.ReactNode;
}

const KpiCard = ({ title, value, variation, icon }: KpiCardProps) => {
  const isPositive = variation !== undefined && variation >= 0;

  return (
    <Card className="p-6 rounded-xl shadow-sm border-0 animate-fade-in bg-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-3xl font-bold mt-1 text-foreground">{value}</p>
          {variation !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${isPositive ? "text-green-600" : "text-red-500"}`}>
              {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span>{isPositive ? "+" : ""}{variation.toFixed(1)}%</span>
              <span className="text-muted-foreground font-normal ml-1">vs. anterior</span>
            </div>
          )}
        </div>
        <div className="p-3 rounded-xl bg-brand-amber/10">
          {icon || <FileText size={24} className="text-brand-amber" />}
        </div>
      </div>
    </Card>
  );
};

export default KpiCard;
