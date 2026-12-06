export type Papel = 'operador_regulacao' | 'operador_unidade' | 'operador_central' | 'operador_gramb' | 'responsavel_carga';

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
