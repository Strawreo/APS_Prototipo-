import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';
import { useAtendimento } from '@/hooks/useAtendimento';

export default function CU10Agendamento() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const {
    listarSolicitacoes,
    listarVagas,
    agendarVaga,
    solicitacoes,
    vagas,
    loading,
    error,
  } = useAtendimento();
  const [solicitacaoSelecionada, setSolicitacaoSelecionada] = useState<string | null>(null);
  const [vagaSelecionada, setVagaSelecionada] = useState<string | null>(null);
  const [cotaSelecionada, setCotaSelecionada] = useState<string | null>('');
  const [comprovante, setComprovante] = useState<any>(null);

  const COTAS = [
    { id: 'cota_001', item: 'Consulta Cardiologia', saldoDisponivel: 10 },
    { id: 'cota_002', item: 'Raio-X Tórax', saldoDisponivel: 0 },
  ];

  if (!usuario) return null;

  const handleAgendar = async () => {
    if (!solicitacaoSelecionada || !vagaSelecionada || !cotaSelecionada) return;
    try {
      const comp = await agendarVaga(solicitacaoSelecionada, vagaSelecionada, cotaSelecionada);
      setComprovante(comp);
    } catch {
      // error handled by hook
    }
  };

  const solicitacoesDisponiveis = solicitacoes.filter((s) => s.estado === 'Autorizada');
  const vagasDisponiveis = vagas.filter((v) => v.disponivel);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU10 — Agendamento de Vaga Ambulatorial</h1>
            <p className="text-blue-600">Operador da regulação municipal — marcar consulta/vaga com consumo de cota.</p>
          </div>

          {/* Seleção de solicitação */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <h2 className="text-sm font-semibold text-blue-900 mb-4">1. Selecionar Solicitação com Entrada na Fila</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Solicitação</label>
                <select
                  value={solicitacaoSelecionada || ''}
                  onChange={(e) => setSolicitacaoSelecionada(e.target.value || null)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione...</option>
                  {solicitacoesDisponiveis.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.protocolo} — {s.item} ({s.municipioId})
                    </option>
                  ))}
                </select>
              </div>
              {solicitacaoSelecionada && (
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Detalhes</label>
                  <div className="p-3 bg-blue-50 rounded-lg text-sm">
                    <p className="text-slate-700">Protocolo: {solicitacoes.find((s) => s.id === solicitacaoSelecionada)?.protocolo}</p>
                    <p className="text-slate-700">Item: {solicitacoes.find((s) => s.id === solicitacaoSelecionada)?.item}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Seleção de vaga e cota */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <h2 className="text-sm font-semibold text-blue-900 mb-4">2. Escolher Vaga e Cota</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Vaga Disponível</label>
                <select
                  value={vagaSelecionada || ''}
                  onChange={(e) => setVagaSelecionada(e.target.value || null)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione uma vaga</option>
                  {vagasDisponiveis.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.horario} — Oferta {v.ofertaId}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Cota Elegível</label>
                <select
                  value={cotaSelecionada}
                  onChange={(e) => setCotaSelecionada(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione a cota</option>
                  {COTAS.map((c) => (
                    <option key={c.id} value={c.id} disabled={c.saldoDisponivel === 0}>
                      {c.item} — Saldo: {c.saldoDisponivel} {c.saldoDisponivel === 0 ? '(esgotado)' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-2">
                <button
                  onClick={handleAgendar}
                  disabled={loading || !solicitacaoSelecionada || !vagaSelecionada || !cotaSelecionada}
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm w-full"
                >
                  {loading ? 'Agendando...' : 'Confirmar Agendamento'}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Comprovante */}
          {comprovante && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl shadow-sm p-6">
              <h2 className="text-sm font-semibold text-emerald-900 mb-3">Comprovante de Marcação</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-700 uppercase">Protocolo</p>
                  <p className="text-sm text-emerald-900">{comprovante.protocolo}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-700 uppercase">Data</p>
                  <p className="text-sm text-emerald-900">{comprovante.data}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-700 uppercase">Hora</p>
                  <p className="text-sm text-emerald-900">{comprovante.hora}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-700 uppercase">Local</p>
                  <p className="text-sm text-emerald-900">{comprovante.local}</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-emerald-600">
                Vaga ocupada, cota consumida e entrada na fila encerrada.
              </p>
            </div>
          )}

          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <p className="font-medium text-blue-800">Regras de negócio:</p>
            <ul className="text-blue-700 mt-1 text-xs space-y-1 list-disc list-inside">
              <li>Somente solicitações com estado "Autorizada" podem ser agendadas.</li>
              <li>Se não houver vaga compatível, a solicitação permanece na fila.</li>
              <li>Ao confirmar, a vaga é ocupada, 1 unidade do saldo da cota é consumida e a entrada ativa na fila é encerrada.</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
