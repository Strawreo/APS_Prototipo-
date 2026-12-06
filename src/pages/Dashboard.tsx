import { useAuth } from '@/contexts/AuthContext';
import { useLayout } from '@/contexts/LayoutContext';
import { Sidebar, Navbar } from '@/components/layout/Sidebar';
import { Calendar, CheckCircle2, FileText, AlertCircle, Upload, Save } from 'lucide-react';

const STATS = [
  { label: 'Agendamentos ativos', value: '24', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { label: 'Ofertas disponíveis', value: '12', icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100' },
  { label: 'Pendências abertas', value: '3', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
  { label: 'Importações recentes', value: '2', icon: Save, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
];

const QUICK_ACTIONS = [
  { path: '/agendamentos', label: 'Desmarcar agendamento', desc: 'CU11 — Cancelamento com reaproveitamento', icon: Calendar, color: 'text-red-600' },
  { path: '/desfecho', label: 'Registrar desfecho', desc: 'CU12 — Resultado Realizado ou Falta', icon: CheckCircle2, color: 'text-green-600' },
  { path: '/ofertas', label: 'Registrar oferta', desc: 'CU13 — Vagas e horários', icon: FileText, color: 'text-indigo-600' },
  { path: '/pendencias', label: 'Revisar pendências', desc: 'CU14 — Fila de espera', icon: AlertCircle, color: 'text-amber-600' },
];

export default function Dashboard() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  if (!usuario) return null;

  return (
    <div className="min-h-screen bg-blue-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-blue-900">Dashboard</h1>
              <p className="text-blue-600">Bem-vindo, {usuario.nome}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-blue-500 bg-blue-100 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="h-3 w-3" />
              <span>Sistema online</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {STATS.map((stat) => (
              <div key={stat.label} className={`bg-white p-6 rounded-xl border ${stat.border} shadow-sm`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-blue-900">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.bg}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Ações Rápidas</h2>
                  <p className="text-sm text-slate-500">Selecione uma operação do sistema</p>
                </div>
              </div>
              <div className="space-y-3">
                {QUICK_ACTIONS.map((action) => (
                  <a
                    key={action.path}
                    href={action.path}
                    className="flex items-center gap-3 px-4 py-3 bg-white border border-blue-100 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${action.color}`}>
                      <action.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-900">{action.label}</span>
                      <p className="text-xs text-gray-500">{action.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <Upload className="h-5 w-5 text-blue-600" />
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Importação de Dados</h2>
                  <p className="text-sm text-slate-500">CSV / XLSX — CU15</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <Upload className="h-5 w-5 text-blue-400" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Importar dados demonstrativos</p>
                  <p className="text-xs text-blue-600">Prévia sem persistência, publicação atômica</p>
                </div>
              </div>
              <a href="/importacao" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline">
                Ir para importação
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
