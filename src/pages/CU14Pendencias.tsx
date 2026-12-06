import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Sidebar, Navbar } from '@/components/layout/Sidebar';
import { Tabela } from '@/components/ui/Tabela';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { AuditToast } from '@/components/ui/AuditToast';
import { Loader } from '@/components/ui/Loader';
import { useAuth } from '@/contexts/AuthContext';
import { useLayout } from '@/contexts/LayoutContext';
import { usePendencias } from '@/hooks/useAgendamentos';
import { AlertCircle } from 'lucide-react';

const schema = z.object({
  entradaId: z.string().min(1, 'Entrada é obrigatória'),
  tipo: z.enum(['cadastral', 'clinica']),
  descricao: z.string().min(1, 'Descrição é obrigatória'),
  responsavel: z.string().min(1, 'Responsável é obrigatório'),
});

const PENDENCIAS_MOCK = [
  { id: 'pe_001', entradaId: 'ent_100', tipo: 'cadastral', descricao: 'CPF divergente no cadastro', responsavel: 'Setor Cadastro', status: 'aberta', createdAt: '2026-12-05', autor: 'Operador GRAMB' },
  { id: 'pe_002', entradaId: 'ent_101', tipo: 'clinica', descricao: 'Exame prévio não realizado', responsavel: 'Regulação Clínica', status: 'aberta', createdAt: '2026-12-06', autor: 'Operador GRAMB' },
];

export default function CU14Pendencias() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { data, loading, carregar, abrir, concluir } = usePendencias();
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<{ open: boolean; sucesso: boolean; acao: string; entidade: string; id: string } | null>(null);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { entradaId: '', tipo: 'cadastral', descricao: '', responsavel: '' },
  });

  if (!usuario) return null;

  const onAbrir = async (values: z.infer<typeof schema>) => {
    try {
      const nova = await abrir(values.entradaId, values.tipo, values.descricao, values.responsavel);
      setToast({ open: true, sucesso: true, acao: 'Abertura de Pendência', entidade: 'Pendência', id: nova.id });
      setModalOpen(false);
      form.reset();
      await carregar();
    } catch (e: any) {
      setToast({ open: false, sucesso: false, acao: 'Abertura de Pendência', entidade: 'Pendência', id: values.entradaId });
      setTimeout(() => setToast(null), 3000);
    }
  };

  const onConcluir = async (id: string, acao: 'concluir' | 'encaminhar') => {
    try {
      await concluir(id, `Pendência ${acao === 'encaminhar' ? 'encaminhada' : 'concluída'}`, acao);
      setToast({ open: true, sucesso: true, acao: `Pendência ${acao}`, entidade: 'Pendência', id });
      await carregar();
    } catch (e: any) {
      setToast({ open: false, sucesso: false, acao: `Pendência ${acao}`, entidade: 'Pendência', id });
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-blue-900">CU14 — Revisar Pendências da Fila de Espera</h1>
              <p className="text-blue-600">Autor e responsável são papéis distintos. Pendência única por entrada e tipo.</p>
            </div>
            <button onClick={() => setModalOpen(true)} className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm hover:shadow-md flex items-center gap-2">
              <AlertCircle className="h-4 w-4" /> Abrir Pendência
            </button>
          </div>

          <div className="bg-white border border-blue-100 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-blue-50 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-blue-900">Pendências da Fila</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">{data.length ? data.length : PENDENCIAS_MOCK.length} pendências</span>
            </div>
            <Tabela
              columns={[
                { key: 'entradaId', label: 'Entrada' },
                { key: 'tipo', label: 'Tipo', render: (i: any) => <Badge variant={i.tipo === 'cadastral' ? 'info' : 'warning'}>{i.tipo}</Badge> },
                { key: 'descricao', label: 'Descrição' },
                { key: 'responsavel', label: 'Responsável' },
                { key: 'status', label: 'Status', render: (i: any) => <Badge variant={i.status === 'aberta' ? 'danger' : 'success'}>{i.status}</Badge> },
                {
                  key: 'acao',
                  label: 'Ação',
                  render: (item: any) =>
                    item.status === 'aberta' ? (
                      <div className="flex gap-2">
                        <button onClick={() => onConcluir(item.id, 'concluir')} className="text-xs text-green-600 hover:text-green-700 font-medium underline-offset-4 hover:underline">Concluir</button>
                        <button onClick={() => onConcluir(item.id, 'encaminhar')} className="text-xs text-blue-600 hover:text-blue-700 font-medium underline-offset-4 hover:underline">Encaminhar</button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    ),
                },
              ]}
              data={data.length ? data : PENDENCIAS_MOCK}
              loading={loading}
            />
          </div>

          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Abrir Nova Pendência"
          >
            <form onSubmit={form.handleSubmit(onAbrir)} className="space-y-4 max-w-md">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-blue-900">Entrada</label>
                <input {...form.register('entradaId')}                   className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white" placeholder="ID da entrada na fila" />
                {form.formState.errors.entradaId && <span className="text-xs text-red-600">{form.formState.errors.entradaId.message}</span>}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-blue-900">Tipo</label>
                <select {...form.register('tipo')} className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white cursor-pointer appearance-none">
                  <option value="cadastral">Cadastral</option>
                  <option value="clinica">Clínica</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-blue-900">Descrição</label>
                <textarea {...form.register('descricao')} rows={3}                   className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white" />
                {form.formState.errors.descricao && <span className="text-xs text-red-600">{form.formState.errors.descricao.message}</span>}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-blue-900">Responsável pela Verificação</label>
                <input {...form.register('responsavel')}                   className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white" />
                {form.formState.errors.responsavel && <span className="text-xs text-red-600">{form.formState.errors.responsavel.message}</span>}
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm">
                <p className="font-medium text-amber-800">Regra (RN16):</p>
                <p className="text-amber-700 mt-1">Nenhum encaminhamento muda por si só a posição na fila. Pendência única por entrada e tipo.</p>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none">Cancelar</button>
                <button type="submit" disabled={form.formState.isSubmitting} className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm hover:shadow-md">
                  {form.formState.isSubmitting ? 'Abrindo...' : 'Abrir Pendência'}
                </button>
              </div>
            </form>
          </Modal>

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
