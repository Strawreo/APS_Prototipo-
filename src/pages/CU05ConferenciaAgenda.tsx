import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';
import { useRegulacao } from '@/hooks/useRegulacao';

export default function CU05ConferenciaAgenda() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const {
    versoes,
    listarVersoesAgenda: carregar,
    conferirAgenda,
    loading,
    error,
  } = useRegulacao();
  const [versaoSelecionada, setVersaoSelecionada] = useState<string | null>(null);
  const [decisao, setDecisao] = useState<'Aceita' | 'Devolvida' | null>(null);
  const [justificativa, setJustificativa] = useState('');

  if (!usuario) return null;

  const handleConferir = async () => {
    if (!versaoSelecionada || !decisao) return;
    if (decisao === 'Devolvida' && !justificativa.trim()) return;
    try {
      await conferirAgenda(versaoSelecionada, decisao, justificativa);
      setVersaoSelecionada(null);
      setDecisao(null);
      setJustificativa('');
      await carregar();
    } catch {
      // error handled by hook
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU05 — Conferência de Agenda</h1>
            <p className="text-blue-600">Operador da Central de Regulação — aceitar ou devolver versões de agenda recebidas.</p>
          </div>

          {/* Lista de versões pendentes */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-blue-900">Versões de Agenda para Conferência</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                {versoes.length} versões
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {versoes.length ? (
                versoes.map((v) => (
                  <div key={v.id} className="px-4 py-4 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Agenda {v.agendaId} — Versão {v.versao}</p>
                        <p className="text-xs text-slate-500">Data: {new Date(v.data).toLocaleDateString('pt-BR')}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          v.status === 'Aceita' ? 'bg-emerald-100 text-emerald-800' :
                          v.status === 'Recebida' ? 'bg-blue-100 text-blue-800' :
                          'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {v.status}
                      </span>
                    </div>
                    {v.status === 'Recebida' && (
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => {
                            setVersaoSelecionada(v.id);
                            setDecisao('Aceita');
                            setJustificativa('');
                          }}
                          className="text-xs text-emerald-600 hover:text-emerald-700 font-medium underline-offset-4 hover:underline"
                        >
                          Aceitar
                        </button>
                        <button
                          onClick={() => {
                            setVersaoSelecionada(v.id);
                            setDecisao('Devolvida');
                            setJustificativa('');
                          }}
                          className="text-xs text-red-600 hover:text-red-700 font-medium underline-offset-4 hover:underline"
                        >
                          Devolver
                        </button>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="px-4 py-8 text-center text-slate-500">
                  Nenhuma versão de agenda pendente para conferência.
                </div>
              )}
            </div>
          </div>

          {/* Modal de decisão */}
          {versaoSelecionada && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setVersaoSelecionada(null)} />
              <div className="relative bg-white w-full max-w-md rounded-2xl shadow-xl p-6 mx-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-blue-900">Confirmar Decisão</h3>
                  <button onClick={() => setVersaoSelecionada(null)} className="text-gray-400 hover:text-gray-600">
                    ✕
                  </button>
                </div>
                <p className="text-sm text-slate-600 mb-4">Versão selecionada: {versaoSelecionada}</p>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700 uppercase">Decisão</label>
                    <div className="flex gap-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value="Aceita"
                          checked={decisao === 'Aceita'}
                          onChange={() => setDecisao('Aceita')}
                          className="rounded text-blue-600 focus:ring-blue-500"
                        />
                        Aceitar
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value="Devolvida"
                          checked={decisao === 'Devolvida'}
                          onChange={() => setDecisao('Devolvida')}
                          className="rounded text-red-600 focus:ring-red-500"
                        />
                        Devolver
                      </label>
                    </div>
                  </div>

                  {decisao === 'Devolvida' && (
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700 uppercase">Justificativa (obrigatória)</label>
                      <textarea
                        value={justificativa}
                        onChange={(e) => setJustificativa(e.target.value)}
                        rows={3}
                        className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none bg-white"
                        placeholder="Informe o motivo da devolução..."
                      />
                    </div>
                  )}
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="mt-6 flex justify-end gap-2">
                  <button
                    onClick={() => setVersaoSelecionada(null)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleConferir}
                    disabled={loading || !decisao || (decisao === 'Devolvida' && !justificativa.trim())}
                    className="px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm"
                  >
                    {loading ? 'Processando...' : 'Confirmar Decisão'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
