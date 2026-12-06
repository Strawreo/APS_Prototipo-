import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';

const ITEMS = ['Consulta Cardiologia', 'Raio-X Tórax', 'Consulta Pediatria', 'Eletrocardiograma'];
const COMPETENCIAS = ['11/2026', '12/2026'];

export default function CU06Diagnostico() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const [filtroItem, setFiltroItem] = useState<string>('');
  const [filtroCompetencia, setFiltroCompetencia] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!usuario) return null;

  // Mock: diagnóstico com ou sem insumos/regra
  const gerarDiagnostico = () => {
    const temRegra = Math.random() > 0.2;
    const temInsumos = Math.random() > 0.2;
    return {
      classificacao: temRegra ? 'Adequado' : 'Não avaliado',
      fatores: temRegra ? ['Demanda alta', 'Oferta insuficiente', 'Ocupação acima do limiar'] : [],
      insumos: temInsumos ? ['Dados de demanda', 'Dados de oferta', 'Taxa de ocupação'] : [],
      versaoRegra: temRegra ? 'v1.2 (aprovada 10/2026)' : null,
      referencia: '12/2026',
    };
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

  const diag = gerarDiagnostico();
  const indisponivel = !diag.versaoRegra || diag.insumos.length === 0;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU06 — Diagnóstico Assistencial</h1>
            <p className="text-blue-600">Gestor GRAMB ou GERES — classificação assistencial com fatores, insumos e versão da regra.</p>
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
              <div className="flex items-end">
                <button
                  onClick={handleConsultar}
                  disabled={loading}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none"
                >
                  Consultar
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}. <button onClick={handleConsultar} className="text-blue-600 font-medium underline">Tentar novamente</button>
            </div>
          )}

          {/* Resultado do diagnóstico */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-blue-900">Resultado do Diagnóstico</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                Referência: {filtroCompetencia || diag.referencia}
              </span>
            </div>

            {indisponivel && (
              <div className="p-6 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                    <span className="text-amber-600">!</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-amber-800">Indisponibilidade Justificada</h3>
                    <p className="text-amber-700 text-sm mt-1">
                      Não foi possível completar o diagnóstico assistencial porque faltam insumos obrigatórios 
                      ou a regra aprovada não está disponível para a competência selecionada. 
                      Isto não deve ser interpretado como ausência de demanda ou oferta — apenas como 
                      limitação de dados para cálculo do limiar.
                    </p>
                    {!diag.versaoRegra && (
                      <p className="text-amber-600 text-xs mt-1">Motivo: Regra de diagnóstico não aprovada para esta competência.</p>
                    )}
                    {diag.insumos.length === 0 && (
                      <p className="text-amber-600 text-xs mt-1">Motivo: Insumos obrigatórios ausentes (demanda, oferta ou ocupação).</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {!indisponivel && (
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-xs font-semibold text-slate-500 uppercase">Classificação</p>
                    <p className="text-sm font-semibold text-blue-900">{diag.classificacao}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-xs font-semibold text-slate-500 uppercase">Versão da Regra</p>
                    <p className="text-sm font-semibold text-blue-900">{diag.versaoRegra}</p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase mb-3">Fatores que Justificam a Classificação</h3>
                  <div className="flex flex-wrap gap-2">
                    {diag.fatores.map((f, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs border border-blue-100">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase mb-3">Insumos Utilizados</h3>
                  <div className="flex flex-wrap gap-2">
                    {diag.insumos.map((i, idx) => (
                      <span key={idx} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs border border-emerald-100">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
                  <p className="font-medium text-blue-800">Referência dos dados:</p>
                  <p className="text-blue-700 mt-1">{diag.referencia} • Fonte: Central GERES</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
