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
import { useDesfechos } from '@/hooks/useAgendamentos';
import { CheckCircle2, ClipboardList } from 'lucide-react';

const schema = z.object({
  agendamentoId: z.string().min(1, 'Selecione um agendamento'),
  resultado: z.enum(['Realizado', 'Falta']),
  justificativa: z.string().min(1, 'Justificativa é obrigatória'),
});

const AGENDAMENTOS = [
  { id: 'ag_001', paciente: 'Maria da Silva', item: 'Consulta Cardiologia', status: 'agendado' },
  { id: 'ag_002', paciente: 'João Pereira', item: 'Raio-X Tórax', status: 'agendado' },
];

export default function CU12Desfecho() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { data, loading, registrar } = useDesfechos();
  const [toast, setToast] = useState<{ open: boolean; sucesso: boolean; acao: string; entidade: string; id: string } | null>(null);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { agendamentoId: '', resultado: 'Realizado', justificativa: '' },
  });

  if (!usuario) return null;

  const onSubmit = async (values: z.infer<typeof schema>) => {
    try {
      const novo = await registrar(values.agendamentoId, values.resultado, values.justificativa);
      setToast({ open: true, sucesso: true, acao: 'Registro de Desfecho', entidade: 'Desfecho', id: novo.id });
      form.reset({ agendamentoId: '', resultado: 'Realizado', justificativa: '' });
    } catch (e: any) {
      setToast({ open: false, sucesso: false, acao: 'Registro de Desfecho', entidade: 'Desfecho', id: values.agendamentoId });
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
            <h1 className="text-2xl font-bold text-blue-900">CU12 — Registrar e Corrigir Desfecho</h1>
            <p className="text-blue-600">Operador da Unidade Executante — único desfecho vigente, histórico preservado em correções</p>
          </div>

          <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-6">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 max-w-md">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-blue-900">Agendamento</label>
                <select
                  {...form.register('agendamentoId')}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white cursor-pointer appearance-none"
                >
                  <option value="">Selecione...</option>
                  {AGENDAMENTOS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.paciente} — {a.item} ({a.status})
                    </option>
                  ))}
                </select>
                {form.formState.errors.agendamentoId && (
                  <span className="text-xs text-red-600">{form.formState.errors.agendamentoId.message}</span>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-blue-900">Resultado</label>
                <div className="flex gap-4">
                  {['Realizado', 'Falta'].map((r) => (
                    <label key={r} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value={r}
                        {...form.register('resultado')}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      {r}
                    </label>
                  ))}
                </div>
                {form.formState.errors.resultado && (
                  <span className="text-xs text-red-600">{form.formState.errors.resultado.message}</span>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-blue-900">Justificativa</label>
                <textarea
                  {...form.register('justificativa')}
                  rows={3}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white"
                  placeholder="Obrigatório para correções e resultado Falta..."
                ></textarea>
                {form.formState.errors.justificativa && (
                  <span className="text-xs text-red-600">{form.formState.errors.justificativa.message}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm hover:shadow-md w-full"
              >
                {form.formState.isSubmitting ? 'Gravando...' : 'Registrar Desfecho'}
              </button>
            </form>
          </div>

          <div className="mt-6 bg-white border border-blue-100 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-blue-50 flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-blue-600" />
              <h2 className="text-sm font-semibold text-blue-900">Histórico de Desfechos</h2>
            </div>
            <Tabela
              columns={[
                { key: 'agendamentoId', label: 'Agendamento' },
                { key: 'resultado', label: 'Resultado', render: (i: any) => <Badge variant={i.resultado === 'Realizado' ? 'success' : 'danger'}>{i.resultado}</Badge> },
                { key: 'justificativa', label: 'Justificativa' },
                { key: 'autor', label: 'Autor' },
                { key: 'data', label: 'Data' },
              ]}
              data={data.length ? data : []}
              loading={loading}
              emptyMessage="Nenhum desfecho registrado ainda."
            />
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
