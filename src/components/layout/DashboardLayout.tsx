import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { useLayout } from '@/contexts/LayoutContext';

export default function DashboardLayout() {
  const { isCollapsed } = useLayout();
  const location = useLocation();

  // Oculta a sidebar completamente na tela de login (não se aplica aqui, mas mantém consistência)
  const isLogin = location.pathname === '/login';

  return (
    <div className="min-h-screen bg-slate-50">
      {!isLogin && <Topbar />}
      <div className="flex">
        {!isLogin && <Sidebar />}
        <main
          className={`flex-1 p-6 md:p-8 transition-all duration-300 ${
            isCollapsed ? 'ml-16' : 'ml-64'
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
