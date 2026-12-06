import { useState, useCallback } from 'react';
import {
  VersaoAgenda,
  ConferenciaAgenda,
  Solicitacao,
  DecisaoRegulatoria,
} from '@/types';
import { regulacaoService } from '@/services/regulacao';

export function useRegulacao() {
  const [versoes, setVersoes] = useState<VersaoAgenda[]>([]);
  const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listarVersoesAgenda = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await regulacaoService.listarVersoesAgenda();
      setVersoes(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro carregar versões de agenda');
    } finally {
      setLoading(false);
    }
  }, []);

  const conferirAgenda = useCallback(async (
    versaoAgendaId: string,
    decisao: 'Aceita' | 'Devolvida',
    justificativa?: string,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await regulacaoService.conferirAgenda(versaoAgendaId, decisao, justificativa);
      setVersoes((prev) => prev.map((v) =>
        v.id === versaoAgendaId ? { ...v, status: decisao } : v
      ));
      return resultado;
    } catch (e: any) {
      setError(e.message || 'Erro ao conferir agenda');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const listarSolicitacoesAvaliacao = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await regulacaoService.listarSolicitacoesAvaliacao();
      setSolicitacoes(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro carregar solicitações');
    } finally {
      setLoading(false);
    }
  }, []);

  const avaliarSolicitacao = useCallback(async (
    protocolo: string,
    decisao: 'Autorizar' | 'Retornar' | 'Rejeitar',
    justificativa?: string,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await regulacaoService.avaliarSolicitacao(protocolo, decisao, justificativa);
      setSolicitacoes((prev) => prev.map((s) =>
        s.protocolo === protocolo ? { ...s, estado: decisao === 'Autorizar' ? 'Autorizada' : decisao } : s
      ));
      return resultado;
    } catch (e: any) {
      setError(e.message || 'Erro ao avaliar solicitação');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    versoes,
    solicitacoes,
    loading,
    error,
    listarVersoesAgenda,
    conferirAgenda,
    listarSolicitacoesAvaliacao,
    avaliarSolicitacao,
  };
}
