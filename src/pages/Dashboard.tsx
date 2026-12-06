import { useAuth } from '@/contexts/AuthContext';
import { Sidebar, Navbar } from '@/components/layout/Sidebar';
import { Calendar, CheckCircle2, FileText, AlertCircle, Upload, Save } from 'lucide-react';

const STATS = [
  { label: 'Agendamentos ativos', value: '24', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Ofertas disponíveis', value: '12', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Pendências abertas', value: '3', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Importações recentes', value: '2', icon: Save, color: 'text-green-600', bg: 'bg-green-50' },
];

export default function Dashboard() {
  const { usuario } = useAuth();
  if (!usuario) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 md:p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-500">Bem-vindo, {usuario.nome}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <span>Sistema online</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {STATS.map((stat) => (
              <div key={stat.label} className={`bg-white p-6 rounded-lg border border-gray-200 shadow-sm ${stat.bg}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary-600" />
                Ações Rápidas
              </h2>
              <div className="space-y-3">
                <a
                  href="/agendamentos"
                  className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Trash2 className="h-5 w-5 text-red-500" />
                  <span className="text-sm font-medium text-gray-700">Desmarcar agendamento (CU11)</span>
                </a>
                <a
                  href="/desfecho"
                  className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium text-gray-700">Registrar desfecho (CU12)</span>
                </a>
                <a
                  href="/ofertas"
                  className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-5 w-5 text-purple-500" />
                  <span className="text-sm font-medium text-gray-700">Registrar oferta (CU13)</span>
                </a>
                <a
                  href="/pendencias"
                  className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <AlertCircle className="h-5 w-5 text-amber-500" />
                  <span className="text-sm font-medium text-gray-700">Revisar pendências (CU14)</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary-600" />
                Importação de Dados
              </h2>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <Upload className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Importar dados demonstrativos</p>
                  <p className="text-xs text-gray-500">CSV / XLSX - CU15</p>
                </div>
              </div>
              <a href="/importacao" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:underline">
                Ir para importação <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

import { Trash2, ArrowRight } from 'lucide-react';
