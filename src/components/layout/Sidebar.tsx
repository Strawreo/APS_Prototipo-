import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Calendar, FileText, Users, Upload, CheckCircle2, AlertCircle, Trash2,
  Save, Search, ArrowRight,
} from 'lucide-react';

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
    <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200">
      <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
        <span className="text-xl font-bold text-primary-600">GRAMB</span>
      </div>
      <nav className="px-4 py-6 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-primary-600 transition-colors"
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200">
        <div className="text-xs text-gray-500 mb-2">{usuario.papel}</div>
        <div className="text-xs text-gray-500 mb-4">Recorte: {usuario.recorte}</div>
        <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors">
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
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-gray-700">Sistema de Gestão da Oferta e Regulação Ambulatorial</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 text-xs text-gray-500">
          <span className="font-medium">Usuário:</span> {usuario.nome}
        </div>
        <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
          <Users className="h-4 w-4 text-gray-400" />
          <span className="text-xs font-medium text-gray-700">{usuario.recorte}</span>
        </div>
      </div>
    </header>
  );
}
