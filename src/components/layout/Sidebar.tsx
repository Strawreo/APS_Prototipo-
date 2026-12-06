import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLayout } from '@/contexts/LayoutContext';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Users,
  Upload,
  CheckCircle2,
  AlertCircle,
  Save,
  Trash2,
  Shield,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Activity,
  Stethoscope,
  PieChart,
  FilePlus,
  UserCheck,
} from 'lucide-react';
import LogoGramb from '@/assets/logo-gramb.svg';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/indicadores', label: 'Indicadores (CU01)', icon: BarChart3 },
  { path: '/envio-agenda', label: 'Envio de Agenda (CU02)', icon: Upload },
  { path: '/comparacao-regional', label: 'Comparação Regional (CU03)', icon: Users },
  { path: '/evolucao-fila', label: 'Evolução da Fila (CU04)', icon: Activity },
  { path: '/conferencia-agenda', label: 'Conferência de Agenda (CU05)', icon: CheckCircle2 },
  { path: '/diagnostico', label: 'Diagnóstico (CU06)', icon: Stethoscope },
  { path: '/cotas', label: 'Cotas (CU07)', icon: PieChart },
  { path: '/solicitacao', label: 'Solicitação (CU08)', icon: FilePlus },
  { path: '/avaliacao', label: 'Avaliação (CU09)', icon: UserCheck },
  { path: '/agendamento', label: 'Agendamento (CU10)', icon: Calendar },
  { path: '/agendamentos', label: 'Agendamentos (CU11)', icon: Calendar },
  { path: '/desfecho', label: 'Desfecho (CU12)', icon: CheckCircle2 },
  { path: '/ofertas', label: 'Ofertas (CU13)', icon: FileText },
  { path: '/pendencias', label: 'Pendências (CU14)', icon: AlertCircle },
  { path: '/importacao', label: 'Importação (CU15)', icon: Upload },
  { path: '/historico-importacoes', label: 'Histórico (CU16)', icon: Save },
];

export function Sidebar() {
  const { usuario, logout } = useAuth();
  const { isCollapsed, toggleSidebar } = useLayout();
  const location = useLocation();

  if (!usuario) return null;

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-blue-900 text-white border-r border-blue-800 transition-all duration-300 ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-blue-800">
          <div className="flex items-center gap-2">
            <img src={LogoGramb} alt="GRAMB" className="h-6 w-auto" />
            {!isCollapsed && (
              <span className="text-lg font-bold tracking-tight">GRAMB</span>
            )}
          </div>
          <button
            onClick={toggleSidebar}
            className="text-blue-300 hover:text-white transition-colors p-2 rounded-md hover:bg-blue-800"
            title={isCollapsed ? 'Expansão' : 'Colapsar'}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>
        <nav className="px-2 py-6 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-800 text-white'
                    : 'text-blue-300 hover:bg-blue-800 hover:text-white'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-blue-200' : 'text-blue-400'}`} />
                {!isCollapsed && item.label}
              </Link>
            );
          })}
        </nav>
        {!isCollapsed && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-800 bg-blue-900/50 backdrop-blur-sm">
            <div className="text-xs text-blue-400 mb-2 uppercase tracking-wider">
              {usuario.papel}
            </div>
            <div className="text-xs text-blue-400 mb-4">Recorte: {usuario.recorte}</div>
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-colors"
            >
              <Trash2 className="h-4 w-4" /> Sair
            </button>
          </div>
        )}
      </aside>

      {/* Overlay para mobile quando sidebar estiver expandido */}
      {isCollapsed ? null : (
        <div
          className="fixed inset-0 z-30 bg-black/20 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}

export function Navbar() {
  const { usuario } = useAuth();
  const { toggleSidebar } = useLayout();
  if (!usuario) return null;
  return (
    <header className="h-16 border-b border-blue-100 bg-white flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="md:hidden text-blue-600 hover:text-blue-700"
          title="Menu"
        >
          <Shield className="h-5 w-5" />
        </button>
        <span className="text-sm font-semibold text-blue-900 hidden md:block">
          Sistema de Gestão da Oferta e Regulação Ambulatorial
        </span>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-3 text-xs text-gray-500">
          <Shield className="h-3 w-3 text-blue-500" />
          <span className="font-medium text-gray-700">{usuario.nome}</span>
          <span className="px-1 py-0.5 bg-blue-100 text-blue-600 rounded text-[10px] font-semibold">
            {usuario.recorte}
          </span>
        </div>
      </div>
    </header>
  );
}
