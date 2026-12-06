import { useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { useAuth } from '@/contexts/AuthContext';
import { useAgendaOferta } from '@/hooks/useAgendaOferta';
import { Upload, FileText } from 'lucide-react';

const UNIDADES = ['Hospital Getúlio Vargas', 'Policlínica Centro', 'UBS Centro', 'UBS Norte', 'UBS Sul'];
const COMPETENCIAS = ['11/2026', '12/2026', '01/2027'];

export default function CU02EnvioAgenda() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { enviar, listar, loading, error, data } = useAgendaOferta();
  const [file, setFile] = useState<File | null>(null);
  const [unidade, setUnidade] = useState<string>('');
  const [competencia, setCompetencia] = useState<string>('');
  const [versaoAnterior, setVersaoAnterior] = useState<string>('');
  const [reenvio, setReenvio] = useState(false);
  const [protocolos, setProtocolos] = useState<string[]>([]);

  if (!usuario) return null;

  const handleEnviar = async () => {
    if (!file) return;
    try {
      const nova = await enviar(unidade, competencia, file, reenvio ? versaoAnterior : undefined);
      setProtocolos((prev) => [...prev, nova.protocolo]);
      setFile(null);
      setUnidade('');
      setCompetencia('');
      setVersaoAnterior('');
      setReenvio(false);
      await listar();
    } catch {
      // error already set by hook
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU02 — Envio de Agenda Mensal</h1>
            <p className="text-blue-600">Operador da Unidade Executante — envio de agenda com validação de vínculo e competência.</p>
          </div>

          {/* Formulário de envio */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <h2 className="text-sm font-semibold text-blue-900 mb-4">Nova Agenda</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Unidade Executante</label>
                <select
                  value={unidade}
                  onChange={(e) => setUnidade(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione...</option>
                  {UNIDADES.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Competência</label>
                <select
                  value={competencia}
                  onChange={(e) => setCompetencia(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione...</option>
                  {COMPETENCIAS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Arquivo (CSV / XLSX)</label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
                  <Upload className="h-6 w-6 text-slate-400 mb-2" />
                  <p className="text-sm text-slate-600">{file ? file.name : 'Selecionar arquivo'}</p>
                  <input type="file" accept=".csv,.xlsx" onChange={(e) => setFile(e.target.files?.[0] || null)} className="hidden" />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={reenvio}
                  onChange={(e) => setReenvio(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                Reenvio após devolução
              </label>
              {reenvio && (
                <div className="mt-3 space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Versão Anterior</label>
                  <select
                    value={versaoAnterior}
                    onChange={(e) => setVersaoAnterior(e.target.value)}
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                  >
                    <option value="">Selecione a versão anterior...</option>
                    {data.map((a) => <option key={a.id} value={a.versao}>{a.versao} — {a.arquivo}</option>)}
                  </select>
                </div>
              )}
            </div>

            <div className="mt-4">
              <button
                onClick={handleEnviar}
                disabled={loading || !unidade || !competencia || !file}
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm w-full"
              >
                {loading ? 'Enviando...' : 'Enviar Agenda'}
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Protocolos gerados */}
          {protocolos.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
              <h2 className="text-sm font-semibold text-blue-900 mb-3">Protocolos Gerados</h2>
              <div className="flex flex-wrap gap-2">
                {protocolos.map((p) => (
                  <span key={p} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm border border-blue-100">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Agendas já enviadas */}
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <h2 className="text-sm font-semibold text-blue-900">Agendas Enviadas</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Unidade</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Competência</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Versão</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Protocolo</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Arquivo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-sm text-slate-700">{a.unidadeId}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{a.competencia}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{a.versao}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          a.status === 'Aceita' ? 'bg-emerald-100 text-emerald-800' :
                          a.status === 'Recebida' ? 'bg-blue-100 text-blue-800' :
                          a.status === 'Devolvida' ? 'bg-amber-100 text-amber-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {a.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500">{a.protocolo}</td>
                      <td className="px-4 py-3 text-sm text-slate-500">{a.arquivo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
