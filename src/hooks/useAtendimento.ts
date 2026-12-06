import { useState, useCallback } from 'react';
import { Solicitacao, Vaga, AgendamentoNova } from '@/types';
import { atendimentoService } from '@/services/atendimento';

export function useAtendimento() {
  const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);
  const [vagas, setVagas] = useState<Vaga[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listarSolicitacoes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await atendimentoService.listarSolicitacoes();
      setSolicitacoes(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro carregar solicitações');
    } finally {
      setLoading(false);
    }
  }, []);

  const criarSolicitacao = useCallback(async (
    municipioId: string,
    item: string,
    dadosEncaminhamento: string,
    protocoloExistente?: string,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const nova = await atendimentoService.criarSolicitacao(
        municipioId, item, dadosEncaminhamento, protocoloExistente
      );
      setSolicitacoes((prev) => [...prev, nova]);
      return nova;
    } catch (e: any) {
      setError(e.message || 'Erro criar solicitação');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const listarVagas = useCallback(async (filtro?: { item?: string; disponivel?: boolean }) => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await atendimentoService.listarVagas(filtro);
      setVagas(resultado);
      return resultado;
    } catch (e: any) {
      setError(e.message || 'Erro carregar vagas');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const agendarVaga = useCallback(async (
    solicitacaoId: string,
    vagaId: string,
    cotaId: string,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const agendamento = await atendimentoService.agendarVaga(solicitacaoId, vagaId, cotaId);
      setVagas((prev) => prev.map((v) =>
        v.id === vagaId ? { ...v, disponivel: false } : v
      ));
      return agendamento;
    } catch (e: any) {
      setError(e.message || 'Erro ao agendar vaga');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    solicitacoes,
    vagas,
    loading,
    error,
    listarSolicitacoes,
    criarSolicitacao,
    listarVagas,
    agendarVaga,
  };
}
