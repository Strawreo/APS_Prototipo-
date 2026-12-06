import { useState } from 'react';
import { Sidebar, Navbar } from '@/components/layout/Sidebar';
import { Tabela } from '@/components/ui/Tabela';
import { Badge } from '@/components/ui/Badge';
import { Loader } from '@/components/ui/Loader';
import { useAuth } from '@/contexts/AuthContext';
import { useImportacoes } from '@/hooks/useAgendamentos';
import { Save, Clock } from 'lucide-react';

export default function CU16Historico() {
  const { usuario } = useAuth();
  const { data, loading, error, carregar } = useImportacoes();
  const [inicio, setInicio] = useState('');
  const [fim, setFim] = useState('');

  if (!usuario) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 md:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">CU16 — Consultar Histórico de Importações</h1>
            <p className="text-gray-500">Leitura da CargaDados, filtro por recorte — não altera a versão ativa</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Período Início</label>
                <input
                  type="date"
                  value={inicio}
                  onChange={(e) => setInicio(e.target.value)}
                  className="input-field"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Período Fim</label>
                <input
                  type="date"
                  value={fim}
                  onChange={(e) => setFim(e.target.value)}
                  className="input-field"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => carregar(inicio || '2026-01-01', fim || '2026-12-31')}
                  disabled={loading}
                  className="btn-primary"
                >
                  {loading ? <Loader className="h-4 w-4" /> : <Save className="h-4 w-4 mr-2" />} Consultar
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <Tabela
              columns={[
                { key: 'arquivo', label: 'Arquivo' },
                { key: 'periodo', label: 'Período' },
                { key: 'origem', label: 'Origem' },
                { key: 'quantidade', label: 'Quantidade' },
                { key: 'status', label: 'Situação', render: (i: any) => <Badge variant={i.status === 'publicada' ? 'success' : 'danger'}>{i.status}</Badge> },
                { key: 'autor', label: 'Autoria' },
                { key: 'data', label: 'Data' },
              ]}
              data={data.length ? data : [
                { id: 'h_001', arquivo: 'carga_novembro_2026.csv', periodo: '01/11/2026 a 30/11/2026', origem: 'Central Municipal', quantidade: 150, status: 'publicada', autor: 'Responsável Carga', data: '2026-11-30' },
              ]}
              loading={loading}
              emptyMessage="Nenhuma carga encontrada no período selecionado."
            />
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
              {error}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
