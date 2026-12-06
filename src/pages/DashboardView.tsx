import { useAuth } from '@/contexts/AuthContext';
import {
  Calendar,
  CheckCircle2,
  FileText,
  AlertCircle,
  Upload,
  Save,
  Trash2,
  Clock,
  BarChart3,
} from 'lucide-react';

const STATS = [
  {
    label: 'Vagas Ofertadas no Mês',
    value: '150',
    icon: Calendar,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    label: 'Taxa de Ocupação Ambulatorial',
    value: '78%',
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
  {
    label: 'Desmarcações Reaproveitadas',
    value: '23',
    icon: Trash2,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
  },
  {
    label: 'Pendências em Aberto',
    value: '3',
    icon: AlertCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-100',
  },
];

const QUICK_ACTIONS = [
  {
    path: '/agendamentos',
    label: 'Desmarcar Agendamento',
    desc: 'CU11 — Cancelamento com reaproveitamento de vaga/cota',
    icon: Clock,
    color: 'text-red-600',
  },
  {
    path: '/desfecho',
    label: 'Registrar Desfecho',
    desc: 'CU12 — Resultado Realizado ou Falta',
    icon: CheckCircle2,
    color: 'text-emerald-600',
  },
  {
    path: '/ofertas',
    label: 'Registrar Oferta',
    desc: 'CU13 — Vagas e horários',
    icon: FileText,
    color: 'text-indigo-600',
  },
  {
    path: '/pendencias',
    label: 'Revisar Pendências',
    desc: 'CU14 — Fila de espera',
    icon: AlertCircle,
    color: 'text-amber-600',
  },
  {
    path: '/importacao',
    label: 'Importar Dados',
    desc: 'CU15 — CSV / XLSX com prévia',
    icon: Upload,
    color: 'text-indigo-600',
  },
  {
    path: '/historico-importacoes',
    label: 'Histórico de Importações',
    desc: 'CU16 — Cargas por período',
    icon: Save,
    color: 'text-emerald-600',
  },
];

const MOVIMENTACOES_RECENTES = [
  { data: '06/12/2026', tipo: 'Desmarcação', operador: 'Operador Regulação Municipal', status: 'Concluído', acao: 'ag_001' },
  { data: '06/12/2026', tipo: 'Desfecho', operador: 'Operador Unidade Executante', status: 'Concluído', acao: 'df_002' },
  { data: '05/12/2026', tipo: 'Oferta de Vagas', operador: 'Operador Central / GERES', status: 'Aprovada', acao: 'of_003' },
  { data: '05/12/2026', tipo: 'Pendência', operador: 'Operador GRAMB', status: 'Aberta', acao: 'pe_004' },
  { data: '04/12/2026', tipo: 'Importação', operador: 'Responsável Carga de Dados', status: 'Publicada', acao: 'imp_005' },
];

export default function DashboardView() {
  const { usuario } = useAuth();
  if (!usuario) return null;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Dashboard</h1>
          <p className="text-blue-600">Bem-vindo, {usuario.nome}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-blue-500 bg-blue-100 px-3 py-1.5 rounded-full border border-blue-200">
          <BarChart3 className="h-3 w-3" />
          <span>Sistema online</span>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className={`bg-white p-6 rounded-2xl border ${stat.border} shadow-sm`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-blue-900">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Atalhos rápidos */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="h-5 w-5 text-blue-600" />
          <div>
            <h2 className="text-xl font-bold text-slate-900">Ações Rápidas</h2>
            <p className="text-sm text-slate-500">Selecione uma operação do sistema</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {QUICK_ACTIONS.map((action) => (
            <a
              key={action.path}
              href={action.path}
              className="flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 hover:shadow-sm transition-all"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${action.color}`}>
                <action.icon className="h-4 w-4" />
              </div>
              <div>
                <span className="text-sm font-medium text-slate-900">{action.label}</span>
                <p className="text-xs text-slate-500">{action.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Movimentações recentes */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Movimentações Recentes</h2>
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
            5 registros
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Data</th>
                <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Tipo</th>
                <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Operador</th>
                <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Ref.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOVIMENTACOES_RECENTES.map((mov, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-700">{mov.data}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{mov.tipo}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{mov.operador}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                        mov.status === 'Concluído' || mov.status === 'Aprovada' || mov.status === 'Publicada'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {mov.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500">{mov.acao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
