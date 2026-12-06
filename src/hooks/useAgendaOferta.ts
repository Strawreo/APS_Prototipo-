import { useState, useCallback } from 'react';
import { AgendaOferta } from '@/types';
import { agendaOfertaService } from '@/services/agendaOferta';

export function useAgendaOferta() {
  const [data, setData] = useState<AgendaOferta[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await agendaOfertaService.listarAgendas();
      setData(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar agendas');
    } finally {
      setLoading(false);
    }
  }, []);

  const enviar = useCallback(async (
    unidadeId: string,
    competencia: string,
    arquivo: File,
    versaoAnterior?: string,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const nova = await agendaOfertaService.enviarAgenda(unidadeId, competencia, arquivo, versaoAnterior);
      setData((prev) => [...prev, nova]);
      return nova;
    } catch (e: any) {
      setError(e.message || 'Erro ao enviar agenda');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, listar, enviar };
}
