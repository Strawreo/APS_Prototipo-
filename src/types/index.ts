export type Papel = 'operador_regulacao' | 'operador_unidade' | 'operador_central' | 'operador_gramb' | 'responsavel_carga' | 'medico_regulador';

export type Recorte = 'municipal' | 'regional' | 'estadual';

export interface Usuario {
  id: string;
  nome: string;
  papel: Papel;
  recorte: Recorte;
  unidade?: string;
}

export interface Agendamento {
  id: string;
  paciente: string;
  cpf: string;
  item: string;
  unidade: string;
  data: string;
  hora: string;
  status: 'agendado' | 'cancelado' | 'realizado' | 'falta';
  desfecho?: 'Realizado' | 'Falta';
  justificativa?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Oferta {
  id: string;
  versao: string;
  item: string;
  horarios: string[];
  vagas: number;
  vagasDisponiveis: number;
  status: 'ativa' | 'encerrada' | 'revisao';
  createdAt: string;
  autor: string;
}

export interface Pendencia {
  id: string;
  entradaId: string;
  tipo: 'cadastral' | 'clinica';
  descricao: string;
  responsavel: string;
  status: 'aberta' | 'concluida' | 'encaminhada';
  acao?: string;
  resultado?: string;
  createdAt: string;
  autor: string;
}

export interface Importacao {
  id: string;
  arquivo: string;
  periodo: string;
  origem: string;
  quantidade: number;
  status: 'publicada' | 'pendente' | 'erro';
  autor: string;
  data: string;
}

export interface Desfecho {
  id: string;
  agendamentoId: string;
  resultado: 'Realizado' | 'Falta';
  justificativa: string;
  autor: string;
  data: string;
  versaoAnterior?: Desfecho;
}

export interface Auditoria {
  id: string;
  acao: string;
  entidade: string;
  entidadeId: string;
  autor: string;
  data: string;
  detalhes: string;
}

export interface ApiError {
  message: string;
  code: string;
  rollback: boolean;
}

/* ===== CU01 — Indicadores ===== */
export interface Indicador {
  id: string;
  nome: string;
  valor: number | null;
  unidade: string;
  competencia: string;
  fonte: string;
  atualizadoEm: string;
  ultimaVersaoCompleta: boolean;
}

/* ===== CU02 — Agenda Oferta ===== */
export interface AgendaOferta {
  id: string;
  unidadeId: string;
  competencia: string;
  versao: string;
  status: 'Recebida' | 'Aceita' | 'Devolvida' | 'Erro';
  protocolo: string;
  arquivo: string;
  versaoAnterior?: string;
  createdAt: string;
  autor: string;
}

export interface VersaoAgenda {
  id: string;
  agendaId: string;
  versao: string;
  status: string;
  data: string;
}

/* ===== CU03 — GERES / Comparação Regional ===== */
export interface GERES {
  id: string;
  nome: string;
  codigo: string;
}

export interface ComparacaoItem {
  geresId: string;
  geresNome: string;
  estoqueFila: number | null;
  ofertaVagas: number | null;
  referencia: string;
}

/* ===== CU04 — Evolução da Fila ===== */
export interface EntradaFila {
  id: string;
  solicitacaoId: string;
  item: string;
  prioridade: number;
  dataEntrada: string;
  status: 'ativa' | 'encerrada';
}

export interface EvolucaoPonto {
  competencia: string;
  entradas: number;
  saidas: number;
  estoque: number | null;
}

/* ===== CU05 — Conferência de Agenda ===== */
export interface ConferenciaAgenda {
  id: string;
  versaoAgendaId: string;
  status: 'Aceita' | 'Devolvida';
  justificativa?: string;
  autor: string;
  data: string;
}

/* ===== CU06 — Diagnóstico Assistencial ===== */
export interface RegraDiagnostico {
  id: string;
  item: string;
  competencia: string;
  versao: string;
  aprovada: boolean;
  limiares: Record<string, number>;
}

export interface Diagnostico {
  classificacao: string;
  fatores: string[];
  insumos: string[];
  versaoRegra: string;
}

/* ===== CU07 — Cotas ===== */
export interface Cota {
  id: string;
  geresId: string;
  municipioId?: string;
  item: string;
  saldoDistribuivel: number;
  saldoUtilizado: number;
}

export interface MovimentacaoCota {
  id: string;
  cotaOrigemId: string;
  cotaDestinoId: string;
  quantidade: number;
  justificativa: string;
  autor: string;
  data: string;
}

/* ===== CU08 — Solicitação ===== */
export interface Solicitacao {
  id: string;
  protocolo: string;
  municipioId: string;
  item: string;
  estado: 'Em avaliação' | 'Devolvida' | 'Retornada' | 'Autorizada';
  versao: number;
  createdAt: string;
  autor: string;
}

/* ===== CU09 — Decisão Regulatória ===== */
export interface DecisaoRegulatoria {
  id: string;
  solicitacaoId: string;
  protocolo: string;
  decisao: 'Autorizar' | 'Retornar' | 'Rejeitar';
  justificativa?: string;
  entradaFilaId?: string;
  autor: string;
  data: string;
}

/* ===== CU10 — Vaga / Agendamento ===== */
export interface Vaga {
  id: string;
  ofertaId: string;
  horario: string;
  disponivel: boolean;
}

export interface AgendamentoNova {
  id: string;
  solicitacaoId: string;
  vagaId: string;
  cotaId: string;
  protocolo: string;
  data: string;
  hora: string;
  local: string;
}
