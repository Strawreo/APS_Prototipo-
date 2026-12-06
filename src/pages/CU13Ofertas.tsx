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
import { useOfertas } from '@/hooks/useAgendamentos';
import { FileText, Plus, Clock } from 'lucide-react';

const schema = z.object({
  versao: z.string().min(1, 'Versão é obrigatória'),
  item: z.string().min(1, 'Item é obrigatório'),
  horarios: z.string().min(1, 'Informe ao menos um horário'),
});

const OFERTAS_MOCK = [
  { id: 'of_001', versao: 'v2026.1', item: 'Consulta Cardiologia', horarios: ['08:00', '09:00', '10:00'], vagas: 30, vagasDisponiveis: 12, status: 'ativa', createdAt: '2026-11-01', autor: 'Central GERES' },
];

export default function CU13Ofertas() {
  const { usuario } = useAuth();
  const { data, loading, carregar, registrar } = useOfertas();
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<{ open: boolean; sucesso: boolean; acao: string; entidade: string; id: string } | null>(null);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { versao: '', item: '', horarios: '' },
  });

  if (!usuario) return null;

  const onSubmit = async (values: z.infer<typeof schema>) => {
    try {
      const horarios = values.horarios.split(',').map((h) => h.trim()).filter(Boolean);
      const nova = await registrar(values.versao, values.item, horarios);
      setToast({ open: true, sucesso: true, acao: 'Registro de Oferta', entidade: 'Oferta', id: nova.id });
      setModalOpen(false);
      form.reset();
      await carregar();
    } catch (e: any) {
      setToast({ open: false, sucesso: false, acao: 'Registro de Oferta', entidade: 'Oferta', id: 'erro' });
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">CU13 — Registrar Oferta de Vagas</h1>
              <p className="text-gray-500">Operador da Central / GERES — oferta vem de versão aceita, persistência atômica</p>
            </div>
            <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2">
              <Plus className="h-4 w-4" /> Nova Oferta
            </button>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <Tabela
              columns={[
                { key: 'versao', label: 'Versão' },
                { key: 'item', label: 'Item' },
                { key: 'horarios', label: 'Horários', render: (i: any) => i.horarios.join(', ') },
                { key: 'vagas', label: 'Vagas' },
                { key: 'vagasDisponiveis', label: 'Disponíveis' },
                { key: 'status', label: 'Status', render: () => <Badge variant="success">Ativa</Badge> },
              ]}
              data={data.length ? data : OFERTAS_MOCK}
              loading={loading}
            />
          </div>

          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Registrar Nova Oferta"
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-md">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Versão</label>
                <input
                  {...form.register('versao')}
                  className="input-field"
                  placeholder="Ex: v2026.2"
                />
                {form.formState.errors.versao && <span className="text-xs text-red-600">{form.formState.errors.versao.message}</span>}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Item / Procedimento</label>
                <input
                  {...form.register('item')}
                  className="input-field"
                  placeholder="Ex: Consulta Cardiologia"
                />
                {form.formState.errors.item && <span className="text-xs text-red-600">{form.formState.errors.item.message}</span>}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Horários (separados por vírgula)</label>
                <input
                  {...form.register('horarios')}
                  className="input-field"
                  placeholder="08:00, 09:00, 10:00"
                />
                {form.formState.errors.horarios && <span className="text-xs text-red-600">{form.formState.errors.horarios.message}</span>}
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-md p-3 text-sm">
                <p className="font-medium text-blue-800">Regras (RN08, RN09):</p>
                <p className="text-blue-700 mt-1">A oferta vem de uma versão aceita. A persistência grava todas as vagas juntas. Revisão que afeta marcações gera encaminhamento, não substituição.</p>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancelar</button>
                <button type="submit" disabled={form.formState.isSubmitting} className="btn-primary">
                  {form.formState.isSubmitting ? 'Registrando...' : 'Registrar Oferta'}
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
