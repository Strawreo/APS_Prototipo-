import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';

const ITEMS = ['Consulta Cardiologia', 'Raio-X Tórax', 'Consulta Pediatria', 'Eletrocardiograma'];
const COMPETENCIAS = ['11/2026', '12/2026'];
const GERES = [
  { id: 'geres_001', nome: 'GERES I — Recife', codigo: 'GERES-I' },
  { id: 'geres_002', nome: 'GERES II — Caruaru', codigo: 'GERES-II' },
  { id: 'geres_003', nome: 'GERES III — Petrolina', codigo: 'GERES-III' },
];

export default function CU03ComparacaoRegional() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const [filtroItem, setFiltroItem] = useState<string>('');
  const [filtroCompetencia, setFiltroCompetencia] = useState<string>('');
  const [geresSelecionados, setGeresSelecionados] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!usuario) return null;

  // Mock data: estoque fila (solicitante) vs oferta vagas (destinatária)
  const gerarDados = () => {
    return GERES.map((g) => {
      const temEstoque = Math.random() > 0.2;
      const temOferta = Math.random() > 0.2;
      return {
        geresId: g.id,
        geresNome: g.nome,
        codigo: g.codigo,
        estoqueFila: temEstoque ? Math.floor(Math.random() * 50) + 10 : null,
        ofertaVagas: temOferta ? Math.floor(Math.random() * 30) + 5 : null,
        referencia: '12/2026',
      };
    });
  };

  const handleConsultar = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simula consulta
      await new Promise((r) => setTimeout(r, 800));
    } catch {
      setError('Falha de consulta');
    } finally {
      setLoading(false);
    }
  };

  const dados = gerarDados();
  const dadosFiltrados = dados.filter((d) => {
    const matchGeres = geresSelecionados.length > 0 ? geresSelecionados.includes(d.geresId) : true;
    return matchGeres;
  });

  const formatValor = (v: number | null) => v === null ? '— (dado ausente)' : v.toString();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU03 — Comparação Regional</h1>
            <p className="text-blue-600">Gestor estadual da GRAMB — compara demanda e oferta entre GERES.</p>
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
                <label className="block text-sm font-semibold text-slate-700">Competência</label>
                <select
                  value={filtroCompetencia}
                  onChange={(e) => setFiltroCompetencia(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Todas</option>
                  {COMPETENCIAS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">GERES</label>
                <div className="space-y-1">
                  {GERES.map((g) => (
                    <label key={g.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={geresSelecionados.includes(g.id)}
                        onChange={(e) => {
                          if (e.target.checked) setGeresSelecionados((prev) => [...prev, g.id]);
                          else setGeresSelecionados((prev) => prev.filter((id) => id !== g.id));
                        }}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      {g.nome}
                    </label>
                  ))}
                </div>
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
                    onClick={() => { setFiltroItem(''); setFiltroCompetencia(''); setGeresSelecionados([]); }}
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

          {/* Tabela de comparação */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center gap-2">
              <h2 className="text-sm font-semibold text-blue-900">Comparação: Estoque da Fila vs Oferta de Vagas</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                Referência: {filtroCompetencia || '12/2026'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">GERES</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase text-center">Estoque da Fila (Solicitante)</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase text-center">Oferta de Vagas (Destinatária)</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Saldo Diferença</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dadosFiltrados.length ? (
                    dadosFiltrados.map((d) => {
                      const diferenca = d.estoqueFila !== null && d.ofertaVagas !== null
                        ? d.ofertaVagas - d.estoqueFila
                        : null;
                      return (
                        <tr key={d.geresId} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium text-slate-900">
                            {d.codigo} — {d.geresNome}
                          </td>
                          <td className="px-4 py-3 text-sm text-center text-slate-700">
                            {formatValor(d.estoqueFila)}
                          </td>
                          <td className="px-4 py-3 text-sm text-center text-slate-700">
                            {formatValor(d.ofertaVagas)}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            {diferenca === null ? (
                              <span className="text-slate-400 text-xs">—</span>
                            ) : (
                              <span className={`text-xs font-medium ${diferenca >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                {diferenca >= 0 ? '+' : ''}{diferenca}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-4 py-8 text-center text-slate-500">
                        Nenhuma GERES selecionada ou nenhum dado encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm">
            <p className="font-medium text-amber-800">Regras de precedência (RN28):</p>
            <p className="text-amber-700 mt-1">
              Registros operacionais completos têm prioridade. Fontes sobrepostas não são somadas. 
              Ausência de dado não é tratada como zero — exibe-se "— (dado ausente)".
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
