import { useState } from 'react';
import { Sidebar, Navbar } from '@/components/layout/Sidebar';
import { Badge } from '@/components/ui/Badge';
import { Loader } from '@/components/ui/Loader';
import { AuditToast } from '@/components/ui/AuditToast';
import { useAuth } from '@/contexts/AuthContext';
import { useLayout } from '@/contexts/LayoutContext';
import { useImportacoes } from '@/hooks/useAgendamentos';
import { Upload, FileText, CheckCircle2 } from 'lucide-react';

export default function CU15Importacao() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { loading, error, importar, carregar } = useImportacoes();
  const [file, setFile] = useState<File | null>(null);
  const [resolucao, setResolucao] = useState<'substituir' | 'manter'>('substituir');
  const [previo, setPrevio] = useState<{ linhas: number; conflitos: string[] } | null>(null);
  const [toast, setToast] = useState<{ open: boolean; sucesso: boolean; acao: string; entidade: string; id: string } | null>(null);

  if (!usuario) return null;

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (f) {
      const ext = f.name.split('.').pop()?.toLowerCase();
      setPrevio({ linhas: 42, conflitos: ext === 'csv' ? [] : ['Conflito de chave duplicada na linha 12'] });
    }
  };

  const onImportar = async () => {
    if (!file) return;
    try {
      const nova = await importar(file, resolucao);
      setToast({ open: true, sucesso: true, acao: 'Importação de Dados', entidade: 'Carga', id: nova.id });
      setFile(null);
      setPrevio(null);
    } catch (e: any) {
      setToast({ open: false, sucesso: false, acao: 'Importação de Dados', entidade: 'Carga', id: 'erro' });
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-blue-900">CU15 — Importar Dados Demonstrativos</h1>
            <p className="text-blue-600">Responsável pela carga de dados — prévia não persiste, publicação atômica com versão única</p>
          </div>

          <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-6">
            <div className="border-2 border-dashed border-blue-200 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
              <label className="block cursor-pointer">
                <Upload className="h-10 w-10 text-blue-600 mb-3" />
                <p className="text-sm font-semibold text-blue-900">Selecionar arquivo (CSV / XLSX)</p>
                <input type="file" accept=".csv,.xlsx" onChange={handleFile} className="hidden" />
                {file && (
                  <p className="text-xs text-blue-600 mt-2">{file.name} ({Math.round(file.size / 1024)} KB)</p>
                )}
              </label>
            </div>

            {file && previo && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-blue-900">Prévia da Importação</h3>
                    <p className="text-blue-700 text-sm mt-1">
                      {previo.linhas} linhas detectadas. {previo.conflitos.length} conflitos encontrados.
                    </p>
                    {previo.conflitos.length > 0 && (
                      <ul className="text-blue-700 text-sm mt-2 list-disc list-inside space-y-1">
                        {previo.conflitos.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    )}
                    <p className="text-blue-700 text-sm mt-3">
                      A prévia não persiste. Confirme para publicar a versão completa.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {file && (
              <div className="mt-6 flex gap-3">
                <select
                  value={resolucao}
                  onChange={(e) => setResolucao(e.target.value as any)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white cursor-pointer appearance-none"
                >
                  <option value="substituir">Substituir versão existente</option>
                  <option value="manter">Manter versão anterior</option>
                </select>
                <button onClick={onImportar} disabled={loading} className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm hover:shadow-md">
                  {loading ? <Loader className="h-4 w-4" /> : 'Publicar Versão Completa'}
                </button>
                <button type="button" onClick={() => { setFile(null); setPrevio(null); }} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none">
                  Cancelar Prévia
                </button>
              </div>
            )}

            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                {error}
              </div>
            )}
          </div>

          {toast && (
            <AuditToast
              isOpen={toast.open}
              onClose={() => setToast(null)}
              acao={toast.acao}
              entidade={toast.entidade}
              entidadeId={toast.id}
              autor={usuario.nome}
              sucesso={toast.sucesso}
            />
          )}
        </main>
      </div>
    </div>
  );
}
