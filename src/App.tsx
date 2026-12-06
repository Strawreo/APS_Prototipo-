import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { LayoutProvider } from '@/contexts/LayoutContext';
import Login from '@/pages/Login';
import DashboardLayout from '@/components/layout/DashboardLayout';
import DashboardView from '@/pages/DashboardView';
import CU11Desmarcar from '@/pages/CU11Desmarcar';
import CU12Desfecho from '@/pages/CU12Desfecho';
import CU13Ofertas from '@/pages/CU13Ofertas';
import CU14Pendencias from '@/pages/CU14Pendencias';
import CU15Importacao from '@/pages/CU15Importacao';
import CU16Historico from '@/pages/CU16Historico';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { usuario, isLoading } = useAuth();
  if (isLoading) return null;
  if (!usuario) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function App() {
  return (
    <AuthProvider>
      <LayoutProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardView />} />
              <Route path="agendamentos" element={<CU11Desmarcar />} />
              <Route path="desfecho" element={<CU12Desfecho />} />
              <Route path="ofertas" element={<CU13Ofertas />} />
              <Route path="pendencias" element={<CU14Pendencias />} />
              <Route path="importacao" element={<CU15Importacao />} />
              <Route path="historico-importacoes" element={<CU16Historico />} />
            </Route>
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </LayoutProvider>
    </AuthProvider>
  );
}

export default App;
