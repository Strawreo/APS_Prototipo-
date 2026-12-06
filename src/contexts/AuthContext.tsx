import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { Usuario, Papel, Recorte } from '@/types';

interface AuthContextType {
  usuario: Usuario | null;
  login: (papel: Papel, recorte: Recorte, nome?: string, unidade?: string) => void;
  logout: () => void;
  temAcesso: (acao: string, recorte?: Recorte) => boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PAPEIS_LABEL: Record<Papel, string> = {
  operador_regulacao: 'Operador da Regulação Municipal',
  operador_unidade: 'Operador da Unidade Executante',
  operador_central: 'Operador da Central / GERES',
  operador_gramb: 'Operador GRAMB / GERES',
  responsavel_carga: 'Responsável pela Carga de Dados',
};

const RECORTES_LABEL: Record<Recorte, string> = {
  municipal: 'Municipal',
  regional: 'Regional',
  estadual: 'Estadual',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback((papel: Papel, recorte: Recorte, nome?: string, unidade?: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setUsuario({
        id: `user_${Date.now()}`,
        nome: nome || `${PAPEIS_LABEL[papel]} ${recorte}`,
        papel,
        recorte,
        unidade,
      });
      setIsLoading(false);
    }, 400);
  }, []);

  const logout = useCallback(() => {
    setUsuario(null);
  }, []);

  const temAcesso = useCallback((acao: string, recorte?: Recorte) => {
    if (!usuario) return false;
    if (recorte && usuario.recorte !== recorte && usuario.recorte !== 'estadual') return false;
    return true;
  }, [usuario]);

  return (
    <AuthContext.Provider value={{ usuario, login, logout, temAcesso, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
