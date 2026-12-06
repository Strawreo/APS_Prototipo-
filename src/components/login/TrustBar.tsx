import { Shield, CheckCircle2, Clock } from 'lucide-react';

interface TrustItem {
  icon: React.ElementType;
  label: string;
}

const TRUST_ITEMS: TrustItem[] = [
  { icon: Shield, label: 'Acesso por papel' },
  { icon: CheckCircle2, label: 'Auditoria completa' },
  { icon: Clock, label: 'Transações seguras' },
];

export function TrustBar() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 border-t border-slate-200 pt-6">
      {TRUST_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-blue-200 transition-colors" key={item.label}>
            <Icon className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-medium text-slate-700">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
