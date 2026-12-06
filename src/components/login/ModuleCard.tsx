import { BarChart3, Calendar, User } from 'lucide-react';

interface ModuleCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  cuCode: string;
  color?: string;
}

const MODULES: ModuleCardProps[] = [
  {
    icon: BarChart3,
    title: 'Gestão da Oferta',
    description: 'Registro e revisão de ofertas de vagas ambulatoriais',
    cuCode: 'CU13',
    color: 'text-indigo-600',
  },
  {
    icon: Calendar,
    title: 'Regulação de Agendamentos',
    description: 'Desmarcação com reaproveitamento de vagas e cotas',
    cuCode: 'CU11',
    color: 'text-amber-600',
  },
  {
    icon: User,
    title: 'Desfechos e Pendências',
    description: 'Registro de resultado (Realizado/Falta) e gestão de pendências',
    cuCode: 'CU12, CU14',
    color: 'text-green-600',
  },
];

export function ModuleCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {MODULES.map((mod) => {
        const Icon = mod.icon;
        return (
          <div className="p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-200 hover:shadow-lg transition-all" key={mod.cuCode}>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${mod.color} bg-blue-50`}>
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">{mod.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-2">{mod.description}</p>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md border border-blue-100 inline-block">
              {mod.cuCode}
            </span>
          </div>
        );
      })}
    </div>
  );
}
