import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Sidebar, Navbar } from '@/components/layout/Sidebar';
import { Tabela } from '@/components/ui/Tabela';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { AuditToast } from '@/components/ui/AuditToast';
import { Loader } from '@/components/ui/Loader';
import { useAuth } from '@/contexts/AuthContext';
import { useLayout } from '@/contexts/LayoutContext';
import { useAgendamentos } from '@/hooks/useAgendamentos';
import { Clock, Trash2, CheckCircle2 } from 'lucide-react';

const AGENDAMENTOS_MOCK = [
  { id: 'ag_001', paciente: 'Maria da Silva', cpf: '123.456.789-00', item: 'Consulta Cardiologia', unidade: 'UBS Centro', data: '2026-12-10', hora: '08:00', status: 'agendado' },
  { id: 'ag_002', paciente: 'João Pereira', cpf: '987.654.321-00', item: 'Raio-X Tórax', unidade: 'UBS Norte', data: '2026-12-10', hora: '09:30', status: 'agendado' },
  { id: 'ag_003', paciente: 'Ana Costa', cpf: '111.222.333-44', item: 'Consulta Pediatria', unidade: 'UBS Centro', data: '2026-12-11', hora: '14:00', status: 'agendado' },
];

export default function CU11Desmarcar() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { data, loading, carregar, desmarcar } = useAgendamentos();
  const [modalOpen, setModalOpen] = useState(false);
  const [sel, setSel] = useState<any>(null);
  const [toast, setToast] = useState<{ open: boolean; sucesso: boolean; acao: string; entidade: string; id: string } | null>(null);

  const form = useForm<{ motivo: string }>({ defaultValues: { motivo: '' } });

  if (!usuario) return null;

  const handleDesmarcar = async (item: any) => {
    setSel(item);
    setModalOpen(true);
  };

  const onSubmit = async (values: { motivo: string }) => {
    if (!sel) return;
    try {
      await desmarcar(sel.id, values.motivo);
      setToast({ open: true, sucesso: true, acao: 'Desmarcação', entidade: 'Agendamento', id: sel.id });
      setModalOpen(false);
      form.reset();
      await carregar();
    } catch (e: any) {
      setToast({ open: false, sucesso: false, acao: 'Desmarcação', entidade: 'Agendamento', id: sel.id });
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
              <h1 className="text-2xl font-bold text-blue-900">CU11 — Desmarcar Atendimento</h1>
              <p className="text-blue-600">Operador da regulação municipal — cancelamento com reaproveitamento de vaga/cota</p>
            </div>
            <button onClick={() => carregar()} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none">
              <Clock className="h-4 w-4 mr-2" /> Atualizar
            </button>
          </div>

          <div className="bg-white border border-blue-100 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-blue-50 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-blue-900">Agendamentos Ativos</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">{data.length ? data.length : AGENDAMENTOS_MOCK.length} agendamentos</span>
            </div>
            <Tabela
              columns={[
                { key: 'paciente', label: 'Paciente' },
                { key: 'cpf', label: 'CPF' },
                { key: 'item', label: 'Item / Procedimento' },
                { key: 'unidade', label: 'Unidade' },
                { key: 'data', label: 'Data' },
                { key: 'hora', label: 'Hora' },
                {
                  key: 'status',
                  label: 'Status',
                  render: () => <Badge variant="info">Agendado</Badge>,
                },
                {
                  key: 'acao',
                  label: 'Ação',
                  render: (item: any) => (
                    <button
                      onClick={() => handleDesmarcar(item)}
                      className="text-sm text-red-600 hover:text-red-700 font-medium underline-offset-4 hover:underline"
                    >
                      Desmarcar
                    </button>
                  ),
                },
              ]}
              data={data.length ? data : AGENDAMENTOS_MOCK}
              loading={loading}
            />
          </div>

          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title={`Confirmar Desmarcação — ${sel?.paciente}`}
          >
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                      <span className="text-amber-600">!</span>
                    </div>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-amber-800">Regras de negócio (RN01, RN02, RN14)</p>
                    <p className="text-amber-700 text-sm mt-1">
                      A reentrada é única, com histórico. O reaproveitamento não libera vaga indisponível nem cota inelegível.
                    </p>
                  </div>
                </div>
              </div>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-blue-900">Motivo da desmarcação</label>
                  <textarea
                    {...form.register('motivo', { required: 'Motivo é obrigatório' })}
                    rows={3}
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white"
                    placeholder="Informe o motivo do cancelamento..."
                  ></textarea>
                  {form.formState.errors.motivo && (
                    <span className="text-xs text-red-600">{form.formState.errors.motivo.message}</span>
                  )}
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setModalOpen(false)} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none">
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm"
                  >
                    Confirmar Desmarcação
                  </button>
                </div>
              </form>
            </div>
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
