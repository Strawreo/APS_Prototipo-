import { useState, useCallback } from 'react';
import { Indicador } from '@/types';
import { indicadoresService } from '@/services/indicadores';

export function useIndicadores() {
  const [data, setData] = useState<Indicador[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const carregar = useCallback(async (filtro?: { item?: string; competencia?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await indicadoresService.getIndicadores(filtro);
      setData(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar indicadores');
    } finally {
      setLoading(false);
    }
  }, []);

  const getUltimaVersaoCompleta = useCallback(async (competencia: string) => {
    setLoading(true);
    setError(null);
    try {
      return await indicadoresService.getUltimaVersaoCompleta(competencia);
    } catch (e: any) {
      setError(e.message || 'Erro ao consultar última versão completa');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, carregar, getUltimaVersaoCompleta };
}
