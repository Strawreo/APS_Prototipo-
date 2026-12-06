import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLayout } from '@/contexts/LayoutContext';
import { Shield, Menu, LogOut, Calendar, ChevronRight } from 'lucide-react';

const BREADCRUMBS: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/indicadores': 'Painel de Indicadores (CU01)',
  '/envio-agenda': 'Envio de Agenda (CU02)',
  '/comparacao-regional': 'Comparação Regional (CU03)',
  '/evolucao-fila': 'Evolução da Fila (CU04)',
  '/conferencia-agenda': 'Conferência de Agenda (CU05)',
  '/diagnostico': 'Diagnóstico Assistencial (CU06)',
  '/cotas': 'Distribuição de Cotas (CU07)',
  '/solicitacao': 'Registro de Solicitação (CU08)',
  '/avaliacao': 'Avaliação de Solicitação (CU09)',
  '/agendamento': 'Agendamento de Vaga (CU10)',
  '/agendamentos': 'Regulação de Agendamentos (CU11)',
  '/desfecho': 'Desfechos de Atendimento (CU12)',
  '/ofertas': 'Gestão da Oferta (CU13)',
  '/pendencias': 'Gestão de Pendências (CU14)',
  '/importacao': 'Importação de Dados (CU15)',
  '/historico-importacoes': 'Histórico de Importações (CU16)',
};

export function Topbar() {
  const { usuario, logout } = useAuth();
  const { toggleSidebar } = useLayout();
  const location = useLocation();
  const navigate = useNavigate();

  const breadcrumb = BREADCRUMBS[location.pathname] || 'Dashboard';

  if (!usuario) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 shadow-sm z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="md:hidden text-blue-600 hover:text-blue-700"
          title="Menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden md:flex flex-col gap-0.5">
          <Link
            to="/dashboard"
            className="text-xs font-semibold text-blue-900 hover:text-blue-700 transition-colors"
          >
            GRAMB
          </Link>
          <div className="flex items-center gap-1 text-xs">
            <ChevronRight className="h-3 w-3 text-slate-400" />
            <span className="text-slate-600">{breadcrumb}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-3">
          <Shield className="h-3 w-3 text-blue-500" />
          <span className="text-xs font-medium text-slate-700">{usuario.nome}</span>
          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-[10px] font-semibold border border-blue-200">
            Recorte {usuario.recorte.charAt(0).toUpperCase() + usuario.recorte.slice(1)}
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Sair</span>
        </button>
      </div>
    </header>
  );
}
