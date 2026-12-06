import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';
import { useRegulacao } from '@/hooks/useRegulacao';

export default function CU09Avaliacao() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const {
    listarSolicitacoesAvaliacao,
    avaliarSolicitacao,
    solicitacoes,
    loading,
    error,
  } = useRegulacao();
  const [protocoloSelecionado, setProtocoloSelecionado] = useState<string | null>(null);
  const [decisao, setDecisao] = useState<'Autorizar' | 'Retornar' | 'Rejeitar' | null>(null);
  const [justificativa, setJustificativa] = useState('');

  if (!usuario) return null;

  const handleAvaliar = async () => {
    if (!protocoloSelecionado || !decisao) return;
    if ((decisao === 'Retornar' || decisao === 'Rejeitar') && !justificativa.trim()) return;
    try {
      await avaliarSolicitacao(protocoloSelecionado, decisao, justificativa);
      setProtocoloSelecionado(null);
      setDecisao(null);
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
            <h1 className="text-2xl font-bold text-blue-900">CU09 — Avaliação de Solicitação Ambulatorial</h1>
            <p className="text-blue-600">Médico regulador estadual — autorizar, retornar ou rejeitar solicitações em avaliação.</p>
          </div>

          {/* Lista de solicitações pendentes */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-blue-900">Solicitações em Avaliação</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                {solicitacoes.length} pendentes
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {solicitacoes.length ? (
                solicitacoes.map((s) => (
                  <div key={s.id} className="px-4 py-4 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{s.item}</p>
                        <p className="text-xs text-slate-500">Protocolo: {s.protocolo} • Município: {s.municipioId}</p>
                      </div>
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {s.estado}
                      </span>
                    </div>
                    {s.estado === 'Em avaliação' && (
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => {
                            setProtocoloSelecionado(s.protocolo);
                            setDecisao('Autorizar');
                            setJustificativa('');
                          }}
                          className="text-xs text-emerald-600 hover:text-emerald-700 font-medium underline-offset-4 hover:underline"
                        >
                          Autorizar
                        </button>
                        <button
                          onClick={() => {
                            setProtocoloSelecionado(s.protocolo);
                            setDecisao('Retornar');
                            setJustificativa('');
                          }}
                          className="text-xs text-amber-600 hover:text-amber-700 font-medium underline-offset-4 hover:underline"
                        >
                          Retornar
                        </button>
                        <button
                          onClick={() => {
                            setProtocoloSelecionado(s.protocolo);
                            setDecisao('Rejeitar');
                            setJustificativa('');
                          }}
                          className="text-xs text-red-600 hover:text-red-700 font-medium underline-offset-4 hover:underline"
                        >
                          Rejeitar
                        </button>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="px-4 py-8 text-center text-slate-500">
                  Nenhuma solicitação em avaliação no momento.
                </div>
              )}
            </div>
          </div>

          {/* Modal de decisão */}
          {protocoloSelecionado && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setProtocoloSelecionado(null)} />
              <div className="relative bg-white w-full max-w-md rounded-2xl shadow-xl p-6 mx-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-blue-900">Registrar Decisão Regulatória</h3>
                  <button onClick={() => setProtocoloSelecionado(null)} className="text-gray-400 hover:text-gray-600">
                    ✕
                  </button>
                </div>
                <p className="text-sm text-slate-600 mb-4">Protocolo: {protocoloSelecionado}</p>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700 uppercase">Decisão</label>
                    <div className="grid grid-cols-3 gap-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value="Autorizar"
                          checked={decisao === 'Autorizar'}
                          onChange={() => setDecisao('Autorizar')}
                          className="rounded text-emerald-600 focus:ring-emerald-500"
                        />
                        Autorizar
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value="Retornar"
                          checked={decisao === 'Retornar'}
                          onChange={() => setDecisao('Retornar')}
                          className="rounded text-amber-600 focus:ring-amber-500"
                        />
                        Retornar
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value="Rejeitar"
                          checked={decisao === 'Rejeitar'}
                          onChange={() => setDecisao('Rejeitar')}
                          className="rounded text-red-600 focus:ring-red-500"
                        />
                        Rejeitar
                      </label>
                    </div>
                  </div>

                  {(decisao === 'Retornar' || decisao === 'Rejeitar') && (
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700 uppercase">Justificativa (obrigatória)</label>
                      <textarea
                        value={justificativa}
                        onChange={(e) => setJustificativa(e.target.value)}
                        rows={3}
                        className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none bg-white"
                        placeholder="Informe o motivo da decisão..."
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
                    onClick={() => setProtocoloSelecionado(null)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleAvaliar}
                    disabled={loading || !decisao || ((decisao === 'Retornar' || decisao === 'Rejeitar') && !justificativa.trim())}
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
