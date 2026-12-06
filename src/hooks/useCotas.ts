import { useState, useCallback } from 'react';
import { Cota, MovimentacaoCota } from '@/types';
import { cotasService } from '@/services/cotas';

export function useCotas() {
  const [data, setData] = useState<Cota[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listar = useCallback(async (filtro?: { item?: string; geresId?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await cotasService.listarCotas(filtro);
      setData(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar cotas');
    } finally {
      setLoading(false);
    }
  }, []);

  const remanejar = useCallback(async (
    cotaOrigemId: string,
    cotaDestinoId: string,
    quantidade: number,
    justificativa: string,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const mov = await cotasService.remanejarCota(cotaOrigemId, cotaDestinoId, quantidade, justificativa);
      return mov;
    } catch (e: any) {
      setError(e.message || 'Erro ao remanejar cota');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, listar, remanejar };
}
