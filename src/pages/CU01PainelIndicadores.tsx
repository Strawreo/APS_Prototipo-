import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';
import { useIndicadores } from '@/hooks/useIndicadores';
import { BarChart3 } from 'lucide-react';

const ITEMS = [
  'Consulta Cardiologia',
  'Raio-X Tórax',
  'Consulta Pediatria',
  'Eletrocardiograma',
  'Consulta Ortopedia',
];

const COMPETENCIAS = ['11/2026', '12/2026'];

export default function CU01PainelIndicadores() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { data, loading, error, carregar, getUltimaVersaoCompleta } = useIndicadores();
  const [filtroItem, setFiltroItem] = useState<string>('');
  const [filtroCompetencia, setFiltroCompetencia] = useState<string>('');
  const [versaoCompleta, setVersaoCompleta] = useState<any>(null);
  const [versaoLoading, setVersaoLoading] = useState(false);

  if (!usuario) return null;

  const handleCarregar = async () => {
    await carregar({ item: filtroItem || undefined, competencia: filtroCompetencia || undefined });
    if (filtroCompetencia) {
      setVersaoLoading(true);
      try {
        const v = await getUltimaVersaoCompleta(filtroCompetencia);
        setVersaoCompleta(v);
      } catch {
        setVersaoCompleta(null);
      } finally {
        setVersaoLoading(false);
      }
    } else {
      setVersaoCompleta(null);
    }
  };

  const formatValor = (v: number | null) => {
    if (v === null) return '— (ausência de dado)';
    return v.toString();
  };

  const isAusencia = (v: number | null) => v === null;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-blue-900">CU01 — Painel de Indicadores</h1>
              <p className="text-blue-600">Consulta de indicadores de regulação ambulatorial por item, competência e recorte.</p>
            </div>
            <button onClick={handleCarregar} disabled={loading} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none">
              <BarChart3 className="h-4 w-4 mr-2" /> Consultar
            </button>
          </div>

          {/* Filtros */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                <label className="block text-sm font-semibold text-slate-700">Recorte</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-900">{usuario.recorte}</span>
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium border border-blue-100">
                    Ativo
                  </span>
                </div>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => { setFiltroItem(''); setFiltroCompetencia(''); }}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:pointer-events-none"
                >
                  Limpar Filtros
                </button>
              </div>
            </div>
          </div>

          {/* Versão completa info */}
          {versaoCompleta && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">Última versão completa publicada</span>
              </div>
              <p className="text-xs text-blue-600 mt-1">
                Competência {versaoCompleta.competencia} • Publicada em {new Date(versaoCompleta.publicadaEm).toLocaleDateString('pt-BR')} • Origem: {versaoCompleta.origem} • Total: {versaoCompleta.totalIndicadores} indicadores
              </p>
            </div>
          )}
          {versaoLoading && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
              <span className="text-sm text-blue-600">Carregando versão completa...</span>
            </div>
          )}

          {/* Estados de erro / aviso */}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Cards de indicadores */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.length ? (
              data.map((ind) => (
                <div key={ind.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-slate-900">{ind.nome}</h3>
                    <span className="text-xs font-medium {ind.ultimaVersaoCompleta ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'} px-2 py-0.5 rounded border {ind.ultimaVersaoCompleta ? 'border-emerald-100' : 'border-amber-100'}">
                      {ind.ultimaVersaoCompleta ? 'Versão completa' : 'Última versão'}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-blue-900 mb-1">{formatValor(ind.valor)}</p>
                  <p className="text-xs text-slate-500">{ind.unidade} • {ind.competencia}</p>
                  <p className="text-xs text-slate-400 mt-1">Fonte: {ind.fonte} • Atualizado: {new Date(ind.atualizadoEm).toLocaleDateString('pt-BR')}</p>
                  {isAusencia(ind.valor) && (
                    <p className="text-xs text-red-600 mt-2">⚠ Ausência de dado (não tratado como zero)</p>
                  )}
                </div>
              ))
            ) : (
              <div className="col-span-full bg-white p-8 rounded-2xl border border-slate-200 text-center">
                <p className="text-slate-500">Nenhum indicador encontrado para os filtros selecionados.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
