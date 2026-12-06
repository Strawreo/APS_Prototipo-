import { useState, useCallback } from 'react';
import { Agendamento, Oferta, Pendencia, Importacao } from '@/types';
import { api } from '@/services/api';

export function useAgendamentos() {
  const [data, setData] = useState<Agendamento[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const carregar = useCallback(async (filtro?: { status?: string; item?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await api.getAgendamentos(filtro);
      setData(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar agendamentos');
    } finally {
      setLoading(false);
    }
  }, []);

  const desmarcar = useCallback(async (id: string, motivo: string) => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await api.desmarcarAgendamento(id, motivo);
      setData((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'cancelado' } : a)));
      return resultado;
    } catch (e: any) {
      setError(e.message || 'Erro ao desmarcar agendamento');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, carregar, desmarcar };
}

export function useDesfechos() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await api.getDesfechos();
      setData(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar desfechos');
    } finally {
      setLoading(false);
    }
  }, []);

  const registrar = useCallback(async (agendamentoId: string, resultado: 'Realizado' | 'Falta', justificativa: string) => {
    setLoading(true);
    setError(null);
    try {
      const novo = await api.registrarDesfecho(agendamentoId, resultado, justificativa);
      setData((prev) => [...prev, novo]);
      return novo;
    } catch (e: any) {
      setError(e.message || 'Erro ao registrar desfecho');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, carregar, registrar };
}

export function useOfertas() {
  const [data, setData] = useState<Oferta[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await api.getOfertas();
      setData(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar ofertas');
    } finally {
      setLoading(false);
    }
  }, []);

  const registrar = useCallback(async (versao: string, item: string, horarios: string[]) => {
    setLoading(true);
    setError(null);
    try {
      const nova = await api.registrarOferta(versao, item, horarios);
      setData((prev) => [...prev, nova]);
      return nova;
    } catch (e: any) {
      setError(e.message || 'Erro ao registrar oferta');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, carregar, registrar };
}

export function usePendencias() {
  const [data, setData] = useState<Pendencia[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await api.getPendencias();
      setData(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar pendências');
    } finally {
      setLoading(false);
    }
  }, []);

  const abrir = useCallback(async (entradaId: string, tipo: 'cadastral' | 'clinica', descricao: string, responsavel: string) => {
    setLoading(true);
    setError(null);
    try {
      const nova = await api.abrirPendencia(entradaId, tipo, descricao, responsavel);
      setData((prev) => [...prev, nova]);
      return nova;
    } catch (e: any) {
      setError(e.message || 'Erro ao abrir pendência');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const concluir = useCallback(async (id: string, resultado: string, acao: 'concluir' | 'encaminhar') => {
    setLoading(true);
    setError(null);
    try {
      const atualizada = await api.concluirPendencia(id, resultado, acao);
      setData((prev) => prev.map((p) => (p.id === id ? { ...p, ...atualizada } : p)));
      return atualizada;
    } catch (e: any) {
      setError(e.message || 'Erro ao concluir pendência');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, carregar, abrir, concluir };
}

export function useImportacoes() {
  const [data, setData] = useState<Importacao[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const carregar = useCallback(async (inicio: string, fim: string) => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await api.getHistoricoImportacoes(inicio, fim);
      setData(resultado);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar histórico');
    } finally {
      setLoading(false);
    }
  }, []);

  const importar = useCallback(async (arquivo: File, resolucao: 'substituir' | 'manter') => {
    setLoading(true);
    setError(null);
    try {
      const nova = await api.importarDados(arquivo, resolucao);
      setData((prev) => [...prev, nova]);
      return nova;
    } catch (e: any) {
      setError(e.message || 'Erro ao importar dados');
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, carregar, importar };
}
