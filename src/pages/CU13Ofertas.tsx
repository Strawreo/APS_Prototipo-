import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLayout } from '@/contexts/LayoutContext';
import { Tabela } from '@/components/ui/Tabela';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { AuditToast } from '@/components/ui/AuditToast';
import { Loader } from '@/components/ui/Loader';
import { useAuth } from '@/contexts/AuthContext';
import { useOfertas } from '@/hooks/useAgendamentos';
import { Plus } from 'lucide-react';

const schema = z.object({
  unidade: z.string().min(1, 'Unidade é obrigatória'),
  item: z.string().min(1, 'Item / Procedimento é obrigatório'),
  quantidade: z.string().min(1, 'Quantidade é obrigatória'),
  cota: z.string().optional(),
  horarios: z.string().min(1, 'Informe ao menos um horário'),
  competencia: z.string().min(1, 'Competência é obrigatória'),
});

const statusBadge = (status: string) => {
  const variants: Record<string, string> = {
    ativa: 'bg-emerald-100 text-emerald-800',
    encerrada: 'bg-slate-100 text-slate-800',
    revisao: 'bg-amber-100 text-amber-800',
  };
  return <Badge variant="info" className={variants[status] || 'bg-slate-100 text-slate-800'}>{status}</Badge>;
};

const OFERTAS_MOCK = [
  { id: 'of_001', codigo: 'OF-2026-001', unidade: 'Hospital Getúlio Vargas', item: 'Consulta Cardiologia', horarios: ['08:00', '09:00', '10:00', '11:00'], vagas: 40, vagasDisponiveis: 12, vagasReservadas: 28, status: 'ativa', competencia: '12/2026', createdAt: '2026-11-01', autor: 'Central GERES' },
  { id: 'of_002', codigo: 'OF-2026-002', unidade: 'Policlínica Centro', item: 'Raio-X Tórax', horarios: ['07:00', '08:00', '09:00'], vagas: 30, vagasDisponiveis: 5, vagasReservadas: 25, status: 'ativa', competencia: '12/2026', createdAt: '2026-11-02', autor: 'Central GERES' },
  { id: 'of_003', codigo: 'OF-2026-003', unidade: 'UBS Centro', item: 'Consulta Pediatria', horarios: ['13:00', '14:00', '15:00', '16:00'], vagas: 20, vagasDisponiveis: 20, vagasReservadas: 0, status: 'revisao', competencia: '12/2026', createdAt: '2026-11-03', autor: 'Central GERES' },
  { id: 'of_004', codigo: 'OF-2026-004', unidade: 'UBS Norte', item: 'Eletrocardiograma', horarios: ['08:00', '09:00'], vagas: 10, vagasDisponiveis: 2, vagasReservadas: 8, status: 'encerrada', competencia: '11/2026', createdAt: '2026-10-30', autor: 'Central GERES' },
];

const UNIDADES = ['Hospital Getúlio Vargas', 'Policlínica Centro', 'UBS Centro', 'UBS Norte', 'UBS Sul'];
const ESPECIALIDADES = ['Consulta Cardiologia', 'Raio-X Tórax', 'Consulta Pediatria', 'Eletrocardiograma', 'Consulta Ortopedia', 'Consulta Oftalmologia', 'Consulta Neurologia'];
const STATUS_OPTIONS = ['ativa', 'encerrada', 'revisao'];

export default function CU13Ofertas() {
  const { usuario } = useAuth();
  const { isCollapsed } = useLayout();
  const { data, loading, carregar, registrar } = useOfertas();
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<{ open: boolean; sucesso: boolean; acao: string; entidade: string; id: string } | null>(null);
  const [filtroEspecialidade, setFiltroEspecialidade] = useState<string>('');
  const [filtroUnidade, setFiltroUnidade] = useState<string>('');
  const [filtroCompetencia, setFiltroCompetencia] = useState<string>('');
  const [filtroStatus, setFiltroStatus] = useState<string>('');

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { unidade: '', item: '', quantidade: '', cota: '', horarios: '', competencia: '' },
  });

  if (!usuario) return null;

  const dadosFiltrados = OFERTAS_MOCK.filter((o) => {
    const matchEspec = filtroEspecialidade ? o.item === filtroEspecialidade : true;
    const matchUnid = filtroUnidade ? o.unidade === filtroUnidade : true;
    const matchComp = filtroCompetencia ? o.competencia === filtroCompetencia : true;
    const matchStat = filtroStatus ? o.status === filtroStatus : true;
    return matchEspec && matchUnid && matchComp && matchStat;
  });

  const onSubmit = async (values: z.infer<typeof schema>) => {
    try {
      const horarios = values.horarios.split(',').map((h) => h.trim()).filter(Boolean);
      const nova = await registrar(values.item, '', horarios);
      setToast({ open: true, sucesso: true, acao: 'Registro de Oferta', entidade: 'Oferta', id: nova.id });
      setModalOpen(false);
      form.reset();
      await carregar();
    } catch (e: any) {
      setToast({ open: false, sucesso: false, acao: 'Registro de Oferta', entidade: 'Oferta', id: 'erro' });
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleAcao = (acao: string, oferta: any) => {
    setToast({ open: true, sucesso: true, acao, entidade: 'Oferta', id: oferta.codigo });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <main className={`flex-1 p-6 md:p-8 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-blue-900">CU13 — Gestão da Oferta</h1>
              <p className="text-blue-600">Registro e revisão de ofertas de vagas ambulatoriais (CU13).</p>
            </div>
            <button onClick={() => setModalOpen(true)} className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm hover:shadow-md flex items-center gap-2">
              <Plus className="h-4 w-4" /> Nova Oferta
            </button>
          </div>

          {/* Filtros */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Especialidade</label>
                <select
                  value={filtroEspecialidade}
                  onChange={(e) => setFiltroEspecialidade(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Todas</option>
                  {ESPECIALIDADES.map((e) => ( <option key={e} value={e}>{e}</option> ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Unidade Executante</label>
                <select
                  value={filtroUnidade}
                  onChange={(e) => setFiltroUnidade(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Todas</option>
                  {UNIDADES.map((u) => ( <option key={u} value={u}>{u}</option> ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Competência</label>
                <input
                  type="month"
                  value={filtroCompetencia}
                  onChange={(e) => setFiltroCompetencia(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Status</label>
                <select
                  value={filtroStatus}
                  onChange={(e) => setFiltroStatus(e.target.value)}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                >
                  <option value="">Todos</option>
                  {STATUS_OPTIONS.map((s) => ( <option key={s} value={s}>{s}</option> ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => { setFiltroEspecialidade(''); setFiltroUnidade(''); setFiltroCompetencia(''); setFiltroStatus(''); }}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:pointer-events-none"
                >
                  Limpar Filtros
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-blue-900">Ofertas Registradas</h2>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                {dadosFiltrados.length} ofertas
              </span>
            </div>
            <Tabela
              columns={[
                { key: 'codigo', label: 'Código' },
                { key: 'unidade', label: 'Unidade' },
                { key: 'item', label: 'Especialidade / Procedimento' },
                { key: 'vagas', label: 'Qtd. Ofertada' },
                { key: 'vagasReservadas', label: 'Cota Reservada' },
                { key: 'competencia', label: 'Competência' },
                { key: 'status', label: 'Status', render: (item: any) => statusBadge(item.status) },
                {
                  key: 'acao',
                  label: 'Ações',
                  render: (item: any) => (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAcao('Revisar', item)}
                        className="text-xs text-blue-600 hover:text-blue-700 font-medium underline-offset-4 hover:underline px-2 py-1"
                      >
                        Revisar
                      </button>
                      {item.status === 'revisao' ? (
                        <button
                          onClick={() => handleAcao('Aprovar', item)}
                          className="text-xs text-emerald-600 hover:text-emerald-700 font-medium underline-offset-4 hover:underline px-2 py-1"
                        >
                          Aprovar
                        </button>
                      ) : (
                        <button
                          onClick={() => handleAcao('Solicitar Ajuste', item)}
                          className="text-xs text-amber-600 hover:text-amber-700 font-medium underline-offset-4 hover:underline px-2 py-1"
                        >
                          Solicitar Ajuste
                        </button>
                      )}
                    </div>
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
            title="Registrar Nova Oferta de Vagas"
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Unidade Executante</label>
                  <select
                    {...form.register('unidade')}
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                  >
                    <option value="">Selecione...</option>
                    {UNIDADES.map((u) => ( <option key={u} value={u}>{u}</option> ))}
                  </select>
                  {form.formState.errors.unidade && <span className="text-xs text-red-600">{form.formState.errors.unidade.message}</span>}
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Especialidade / Procedimento</label>
                  <select
                    {...form.register('item')}
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white cursor-pointer appearance-none"
                  >
                    <option value="">Selecione...</option>
                    {ESPECIALIDADES.map((e) => ( <option key={e} value={e}>{e}</option> ))}
                  </select>
                  {form.formState.errors.item && <span className="text-xs text-red-600">{form.formState.errors.item.message}</span>}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Quantidade de Vagas</label>
                  <input
                    {...form.register('quantidade')}
                    type="number"
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                    placeholder="Ex: 30"
                  />
                  {form.formState.errors.quantidade && <span className="text-xs text-red-600">{form.formState.errors.quantidade.message}</span>}
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Cota Reservada</label>
                  <input
                    {...form.register('cota')}
                    type="number"
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                    placeholder="Ex: 5"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Competência</label>
                  <input
                    {...form.register('competencia')}
                    type="month"
                    className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                  />
                  {form.formState.errors.competencia && <span className="text-xs text-red-600">{form.formState.errors.competencia.message}</span>}
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Horários (separados por vírgula)</label>
                <input
                  {...form.register('horarios')}
                  className="block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                  placeholder="08:00, 09:00, 10:00, 11:00"
                />
                {form.formState.errors.horarios && <span className="text-xs text-red-600">{form.formState.errors.horarios.message}</span>}
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
                <p className="font-medium text-blue-800">Regras (RN08, RN09):</p>
                <p className="text-blue-700 mt-1">A oferta vem de uma versão aceita. A persistência grava todas as vagas juntas. Revisão que afeta marcações gera encaminhamento, não substituição.</p>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none">Cancelar</button>
                <button type="submit" disabled={form.formState.isSubmitting} className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm hover:shadow-md">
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
