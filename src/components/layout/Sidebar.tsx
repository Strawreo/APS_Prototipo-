import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { LayoutDashboard, Calendar, FileText, Users, Upload, CheckCircle2, AlertCircle, Save, Trash2, Shield } from 'lucide-react';
import LogoGramb from '@/assets/logo-gramb.svg';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/agendamentos', label: 'Agendamentos (CU11)', icon: Calendar },
  { path: '/desfecho', label: 'Desfecho (CU12)', icon: CheckCircle2 },
  { path: '/ofertas', label: 'Ofertas (CU13)', icon: FileText },
  { path: '/pendencias', label: 'Pendências (CU14)', icon: AlertCircle },
  { path: '/importacao', label: 'Importação (CU15)', icon: Upload },
  { path: '/historico-importacoes', label: 'Histórico (CU16)', icon: Save },
];

export function Sidebar() {
  const { usuario, logout } = useAuth();
  if (!usuario) return null;

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-blue-900 text-white border-r border-blue-800">
      <div className="flex items-center justify-between h-16 px-6 border-b border-blue-800">
        <div className="flex items-center gap-3">
          <img src={LogoGramb} alt="GRAMB" className="h-8 w-auto" />
          <span className="text-lg font-bold tracking-tight">GRAMB</span>
        </div>
        <button onClick={logout} className="text-blue-300 hover:text-white transition-colors">
          <Shield className="h-5 w-5" />
        </button>
      </div>
      <nav className="px-4 py-6 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-blue-300 hover:bg-blue-800 hover:text-white transition-colors"
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-blue-800 bg-blue-900/50 backdrop-blur-sm">
        <div className="text-xs text-blue-400 mb-2 uppercase tracking-wider">{usuario.papel}</div>
        <div className="text-xs text-blue-400 mb-4">Recorte: {usuario.recorte}</div>
        <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-colors">
          <Trash2 className="h-4 w-4" /> Sair
        </button>
      </div>
    </aside>
  );
}

export function Navbar() {
  const { usuario } = useAuth();
  if (!usuario) return null;
  return (
    <header className="h-16 border-b border-blue-100 bg-white flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-blue-900">Sistema de Gestão da Oferta e Regulação Ambulatorial</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-3 text-xs text-gray-500">
          <Shield className="h-3 w-3 text-blue-500" />
          <span className="font-medium text-gray-700">{usuario.nome}</span>
          <span className="px-1 py-0.5 bg-blue-100 text-blue-600 rounded text-[10px] font-semibold">{usuario.recorte}</span>
        </div>
      </div>
    </header>
  );
}
