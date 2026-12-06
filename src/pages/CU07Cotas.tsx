import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';
import { useCotas } from '@/hooks/useCotas';

const ITENS = ['Consulta Cardiologia', 'Raio-X Tórax', 'Consulta Pediatria'];
const GERES = [
  { id: 'geres_001', nome: 'GERES I — Recife' },
  { id: 'geres_002', nome: 'GERES II — Caruaru' },
];
const DESTINOS = [
  { id: 'geres', label: 'GERES (destino)' },
  { id: 'municipio', label: 'Município (destino)' },
];

export default function CU07Cotas() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { data, loading, error, remanejar } = useCotas();
  const [oferta, setOferta] = useState<string>('');
  const [origem, setOrigem] = useState<string>('');
  const [destino, setDestino] = useState<string>('');
  const [quantidade, setQuantidade] = useState<string>('');
  const [justificativa, setJustificativa] = useState<string>('');
  const [movimentacao, setMovimentacao] = useState<any>(null);

  if (!usuario) return null;

  const handleRemanejar = async () => {
    if (!quantidade || !justificativa.trim()) return;
    try {
      const mov = await remanejar(origem || 'geres_001', destino || 'geres_002', parseInt(quantidade), justificativa);
      setMovimentacao(mov);
      setQuantidade('');
      setJustificativa('');
    } catch {
      // error handled by hook
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU07 — Distribuição e Remanejamento de Cotas</h1>
            <p className="text-blue-600">Gestor estadual da GRAMB ou gestor GERES — remanejo de saldos de cota entre origens e destinos.</p>
          </div>

          {/* Formulário de remanejamento */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <h2 className="text-sm font-semibold text-blue-900 mb-4">Remanejar Cota</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Oferta</label>
                <select
                  value={oferta}
                  onChange={(e) => setOferta(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione a oferta</option>
                  {ITENS.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Origem (remanejamento)</label>
                <select
                  value={origem}
                  onChange={(e) => setOrigem(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione a origem</option>
                  {GERES.map((g) => <option key={g.id} value={g.id}>{g.nome}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Destino</label>
                <select
                  value={destino}
                  onChange={(e) => setDestino(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione o destino</option>
                  {DESTINOS.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Quantidade</label>
                <input
                  type="number"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                  placeholder="0"
                />
              </div>
              <div className="space-y-2 col-span-full lg:col-span-4">
                <label className="block text-sm font-semibold text-slate-700">Justificativa (obrigatória no remanejamento)</label>
                <textarea
                  value={justificativa}
                  onChange={(e) => setJustificativa(e.target.value)}
                  rows={2}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                  placeholder="Informe o motivo do remanejamento..."
                />
              </div>
              <div className="flex items-end col-span-full lg:col-span-4">
                <button
                  onClick={handleRemanejar}
                  disabled={loading || !origem || !destino || !quantidade || !justificativa.trim()}
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm"
                >
                  {loading ? 'Processando...' : 'Confirmar Remanejamento'}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          {movimentacao && (
            <div className="mb-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-700">
              <p className="font-semibold">Remanejamento confirmado</p>
              <p className="text-sm mt-1">Quantidade: {movimentacao.quantidade} • Justificativa: {movimentacao.justificativa} • Autor: {movimentacao.autor}</p>
            </div>
          )}

          {/* Tabela de cotas */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-blue-900">Saldos de Cota por GERES</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                {data.length} cotas
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">GERES</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Município</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Item</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase text-right">Saldo Distribuível</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase text-right">Saldo Utilizado</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase text-right">Saldo Livre</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.length ? (
                    data.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-sm text-slate-700">{c.geresId}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{c.municipioId || '—'}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{c.item}</td>
                        <td className="px-4 py-3 text-sm text-right text-slate-700">{c.saldoDistribuivel}</td>
                        <td className="px-4 py-3 text-sm text-right text-slate-700">{c.saldoUtilizado}</td>
                        <td className="px-4 py-3 text-sm text-right font-semibold text-blue-900">
                          {c.saldoDistribuivel - c.saldoUtilizado}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-4 py-8 text-center text-slate-500">
                        Nenhuma cota encontrada.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <p className="font-medium text-blue-800">Regras de negócio:</p>
            <ul className="text-blue-700 mt-1 text-xs space-y-1 list-disc list-inside">
              <li>Justificativa é obrigatória para remanejamento entre cotas.</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
