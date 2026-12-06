import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';

const ITEMS = ['Consulta Cardiologia', 'Raio-X Tórax', 'Consulta Pediatria', 'Eletrocardiograma'];

const MESES = ['09/2026', '10/2026', '11/2026', '12/2026'];

export default function CU04EvolucaoFila() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const [filtroItem, setFiltroItem] = useState<string>('');
  const [dataInicio, setDataInicio] = useState<string>('');
  const [dataFim, setDataFim] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!usuario) return null;

  // Mock: série mensal com lacunas (ausência de dado)
  const gerarSerie = () => {
    return MESES.map((m, i) => {
      const temDados = Math.random() > 0.15;
      return {
        competencia: m,
        entradas: temDados ? Math.floor(Math.random() * 30) + 5 : 0,
        saidas: temDados ? Math.floor(Math.random() * 25) + 5 : 0,
        estoque: temDados ? Math.floor(Math.random() * 40) + 10 : null,
      };
    });
  };

  const handleConsultar = async () => {
    setLoading(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, 800));
    } catch {
      setError('Falha de consulta');
    } finally {
      setLoading(false);
    }
  };

  const dados = gerarSerie();
  const totalEntradas = dados.reduce((s, d) => s + d.entradas, 0);
  const totalSaidas = dados.reduce((s, d) => s + d.saidas, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU04 — Evolução da Fila de Espera</h1>
            <p className="text-blue-600">Gestor GRAMB ou GERES — série mensal de entradas, saídas e estoque da fila.</p>
          </div>

          {/* Filtros */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Item / Procedimento</label>
                <select
                  value={filtroItem}
                  onChange={(e) => setFiltroItem(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Todos</option>
                  {ITEMS.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Período Início</label>
                <input
                  type="date"
                  value={dataInicio}
                  onChange={(e) => setDataInicio(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Período Fim</label>
                <input
                  type="date"
                  value={dataFim}
                  onChange={(e) => setDataFim(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                />
              </div>
              <div className="flex items-end">
                <div className="flex gap-2">
                  <button
                    onClick={handleConsultar}
                    disabled={loading}
                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    Consultar
                  </button>
                  <button
                    onClick={() => { setFiltroItem(''); setDataInicio(''); setDataFim(''); }}
                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    Limpar Filtros
                  </button>
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}. <button onClick={handleConsultar} className="text-blue-600 font-medium underline">Tentar novamente</button>
            </div>
          )}

          {/* Resumo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Total de Entradas</p>
              <p className="text-2xl font-bold text-blue-900">{totalEntradas}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Total de Saídas</p>
              <p className="text-2xl font-bold text-blue-900">{totalSaidas}</p>
            </div>
          </div>

          {/* Tabela + Gráfico */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center gap-2">
                <h2 className="text-sm font-semibold text-blue-900">Série Mensal</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Competência</th>
                      <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase text-right">Entradas</th>
                      <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase text-right">Saídas</th>
                      <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase text-right">Estoque</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {dados.map((d) => (
                      <tr key={d.competencia} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-slate-900">{d.competencia}</td>
                        <td className="px-4 py-3 text-sm text-right text-slate-700">{d.entradas}</td>
                        <td className="px-4 py-3 text-sm text-right text-slate-700">{d.saidas}</td>
                        <td className="px-4 py-3 text-sm text-right">
                          {d.estoque === null ? (
                            <span className="text-slate-400">— (lacuna)</span>
                          ) : (
                            <span className="text-blue-900">{d.estoque}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
              <h2 className="text-sm font-semibold text-blue-900 mb-4">Gráfico de Barras</h2>
              <div className="flex items-end gap-2 h-48">
                {dados.map((d) => {
                  const maxVal = Math.max(...dados.map((x) => x.entradas));
                  const altura = maxVal > 0 ? (d.entradas / maxVal) * 100 : 0;
                  const temDados = d.estoque !== null;
                  return (
                    <div key={d.competencia} className="flex flex-col items-center gap-2">
                      <div
                        className={`w-full bg-blue-600 rounded-t-lg transition-all duration-500`}
                        style={{ height: `${altura}%`, opacity: temDados ? 1 : 0.4 }}
                      />
                      <span className="text-xs text-slate-500">{d.competencia}</span>
                      <span className="text-xs font-medium text-blue-900">{d.entradas}</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400 mt-3">
                Barras com opacidade reduzida indicam competências sem dado (lacuna, sem interpolação).
              </p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <p className="font-medium text-blue-800">Regras de negócio:</p>
            <ul className="text-blue-700 mt-1 text-xs space-y-1 list-disc list-inside">
              <li>Saídas são deduplicadas por episódio (agendamento + desfecho do mesmo episódio conta como uma saída).</li>
              <li>Lacunas nas competências sem dados são mantidas — não há interpolação.</li>
              <li>Estoque é exibido como "— (lacuna)" quando não há dado, nunca como zero.</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
