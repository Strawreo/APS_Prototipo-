import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLayout } from '@/contexts/LayoutContext';
import { Tabela } from '@/components/ui/Tabela';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { AuditToast } from '@/components/ui/AuditToast';
import { Loader } from '@/components/ui/Loader';
import { useAuth } from '@/contexts/AuthContext';
import { useAgendamentos } from '@/hooks/useAgendamentos';
import { Clock } from 'lucide-react';

const AGENDAMENTOS_MOCK = [
  { id: 'ag_001', paciente: 'Maria da Silva', cpf: '123.456.789-00', item: 'Consulta Cardiologia', unidade: 'UBS Centro', data: '2026-12-10', hora: '08:00', status: 'agendado' },
  { id: 'ag_002', paciente: 'João Pereira', cpf: '987.654.321-00', item: 'Raio-X Tórax', unidade: 'UBS Norte', data: '2026-12-10', hora: '09:30', status: 'agendado' },
  { id: 'ag_003', paciente: 'Ana Costa', cpf: '111.222.333-44', item: 'Consulta Pediatria', unidade: 'UBS Centro', data: '2026-12-11', hora: '14:00', status: 'agendado' },
  { id: 'ag_004', paciente: 'Carlos Eduardo', cpf: '555.666.777-88', item: 'Eletrocardiograma', unidade: 'UBS Sul', data: '2026-12-12', hora: '10:15', status: 'agendado' },
  { id: 'ag_005', paciente: 'Fernanda Lima', cpf: '222.333.444-55', item: 'Consulta Ortopedia', unidade: 'UBS Centro', data: '2026-12-12', hora: '11:30', status: 'agendado' },
];

export default function CU11Desmarcar() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { data, loading, carregar, desmarcar } = useAgendamentos();
  const [modalOpen, setModalOpen] = useState(false);
  const [sel, setSel] = useState<any>(null);
  const [toast, setToast] = useState<{ open: boolean; sucesso: boolean; acao: string; entidade: string; id: string } | null>(null);
  const [filtroStatus, setFiltroStatus] = useState<string>('');
  const [buscaPaciente, setBuscaPaciente] = useState('');

  const form = useForm<{ motivo: string }>({ defaultValues: { motivo: '' } });

  if (!usuario) return null;

  const dadosFiltrados = AGENDAMENTOS_MOCK.filter((a) => {
    const matchStatus = filtroStatus ? a.status === filtroStatus : true;
    const matchPaciente = buscaPaciente ? a.paciente.toLowerCase().includes(buscaPaciente.toLowerCase()) : true;
    return matchStatus && matchPaciente;
  });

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

  const statusBadge = (status: string) => {
    const variants: Record<string, string> = {
      agendado: 'bg-blue-100 text-blue-800',
      cancelado: 'bg-red-100 text-red-800',
      realizado: 'bg-emerald-100 text-emerald-800',
      falta: 'bg-amber-100 text-amber-800',
    };
    return <Badge variant="info" className={variants[status] || 'bg-slate-100 text-slate-800'}>{status}</Badge>;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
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

          {/* Filtros */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Status</label>
                <select
                  value={filtroStatus}
                  onChange={(e) => setFiltroStatus(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Todos</option>
                  <option value="agendado">Agendado</option>
                  <option value="cancelado">Cancelado</option>
                  <option value="realizado">Realizado</option>
                  <option value="falta">Falta</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Buscar Paciente / CPF</label>
                <input
                  type="text"
                  value={buscaPaciente}
                  onChange={(e) => setBuscaPaciente(e.target.value)}
                  placeholder="Nome ou CPF..."
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Data</label>
                <input
                  type="date"
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => { setFiltroStatus(''); setBuscaPaciente(''); }}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:pointer-events-none"
                >
                  Limpar Filtros
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-blue-900">Agendamentos</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                {dadosFiltrados.length} agendamentos
              </span>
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
                  render: (item: any) => statusBadge(item.status),
                },
                {
                  key: 'acao',
                  label: 'Ação',
                  render: (item: any) =>
                    item.status === 'agendado' ? (
                      <button
                        onClick={() => handleDesmarcar(item)}
                        className="text-sm text-red-600 hover:text-red-700 font-medium underline-offset-4 hover:underline"
                      >
                        Desmarcar
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    ),
                },
              ]}
              data={data.length ? data : dadosFiltrados}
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
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white"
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
