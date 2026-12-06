import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';
import { useAtendimento } from '@/hooks/useAtendimento';

const MUNICIPIOS = ['Recife', 'Caruaru', 'Petrolina', 'Gravatá', 'Palmares'];
const ITENS = ['Consulta Cardiologia', 'Raio-X Tórax', 'Consulta Pediatria', 'Eletrocardiograma'];

export default function CU08Solicitacao() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { criarSolicitacao, loading, error } = useAtendimento();
  const [municipio, setMunicipio] = useState<string>('');
  const [item, setItem] = useState<string>('');
  const [dadosEncaminhamento, setDadosEncaminhamento] = useState<string>('');
  const [protocoloExistente, setProtocoloExistente] = useState<string>('');
  const [correcao, setCorrecao] = useState(false);
  const [protocoloGerado, setProtocoloGerado] = useState<string | null>(null);

  if (!usuario) return null;

  const handleCriar = async () => {
    if (!municipio || !item || !dadosEncaminhamento) return;
    try {
      const nova = await criarSolicitacao(municipio, item, dadosEncaminhamento, correcao ? protocoloExistente : undefined);
      setProtocoloGerado(nova.protocolo);
      setMunicipio('');
      setItem('');
      setDadosEncaminhamento('');
      setProtocoloExistente('');
      setCorrecao(false);
    } catch {
      // error handled by hook
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU08 — Registrar e Corrigir Solicitação</h1>
            <p className="text-blue-600">Operador da regulação da SMS — encaminhamento ambulatorial com ou without protocolo existente.</p>
          </div>

          {/* Formulário de solicitação */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
            <h2 className="text-sm font-semibold text-blue-900 mb-4">Nova Solicitação</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Município</label>
                <select
                  value={municipio}
                  onChange={(e) => setMunicipio(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione...</option>
                  {MUNICIPIOS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Item / Procedimento</label>
                <select
                  value={item}
                  onChange={(e) => setItem(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione...</option>
                  {ITENS.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div className="space-y-2 col-span-full">
                <label className="block text-sm font-semibold text-slate-700">Dados Demonstrativos do Encaminhamento</label>
                <textarea
                  value={dadosEncaminhamento}
                  onChange={(e) => setDadosEncaminhamento(e.target.value)}
                  rows={3}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                  placeholder="Descreva o encaminhamento..."
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={correcao}
                  onChange={(e) => setCorrecao(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                Corrigir solicitação devolvida/retornada (protocolo existente)
              </label>
              {correcao && (
                <div className="mt-3 space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Protocolo Existente</label>
                  <input
                    type="text"
                    value={protocoloExistente}
                    onChange={(e) => setProtocoloExistente(e.target.value)}
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                    placeholder="Ex: PROT-2026-010"
                  />
                </div>
              )}
            </div>

            <div className="mt-4">
              <button
                onClick={handleCriar}
                disabled={loading || !municipio || !item || !dadosEncaminhamento}
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm w-full"
              >
                {loading ? 'Processando...' : 'Registrar Solicitação'}
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          {protocoloGerado && (
            <div className="mt-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-700">
              <p className="font-semibold">Solicitação registrada com sucesso</p>
              <p className="text-sm mt-1">Protocolo: {protocoloGerado} • Situação: Em avaliação</p>
              <p className="text-xs text-emerald-600 mt-2">
                A solicitação não é inserida na fila antes da autorização do médico regulador (CU09).
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
