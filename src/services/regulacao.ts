import {
  ConferenciaAgenda,
  VersaoAgenda,
  DecisaoRegulatoria,
  Solicitacao,
  EntradaFila,
  Usuario,
  Papel,
  Recorte,
  ApiError,
} from '@/types';

const DELAY = 600;

function delay(ms: number = DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class RegulacaoService {
  private usuario: Usuario | null = null;

  setUsuario(u: Usuario | null) {
    this.usuario = u;
  }

  private validarAcesso(acao: string, recorte?: Recorte) {
    if (!this.usuario) {
      throw this.erro('Acesso negado: usuário não autenticado', 'UNAUTHENTICATED');
    }
    if (recorte && this.usuario.recorte !== recorte && this.usuario.recorte !== 'estadual') {
      throw this.erro('Acesso negado: recorte insuficiente para esta ação', 'FORBIDDEN');
    }
  }

  private erro(message: string, code: string, rollback = true): ApiError {
    return { message, code, rollback };
  }

  async listarVersoesAgenda() {
    await delay();
    this.validarAcesso('consultar_versoes_agenda');

    return [
      {
        id: 'va_001',
        agendaId: 'agenda_001',
        versao: 'v1',
        status: 'Recebida',
        data: '2026-11-30T08:00:00Z',
      },
      {
        id: 'va_002',
        agendaId: 'agenda_002',
        versao: 'v2',
        status: 'Aceita',
        data: '2026-10-31T14:00:00Z',
      },
      {
        id: 'va_003',
        agendaId: 'agenda_003',
        versao: 'v1',
        status: 'Devolvida',
        data: '2026-11-25T10:30:00Z',
      },
    ];
  }

  async conferirAgenda(versaoAgendaId: string, decisao: 'Aceita' | 'Devolvida', justificativa?: string) {
    await delay(1000);
    this.validarAcesso('conferir_agenda');

    if (decisao === 'Devolvida' && (!justificativa || justificativa.trim().length < 5)) {
      throw this.erro('Justificativa é obrigatória para devolução', 'VALIDATION_ERROR');
    }

    if (Math.random() < 0.1) {
      throw this.erro('Falha de gravação: estado anterior mantido', 'WRITE_ERROR');
    }

    return {
      id: `conf_${Date.now()}`,
      versaoAgendaId,
      status: decisao,
      justificativa,
      autor: this.usuario!.nome,
      data: new Date().toISOString(),
    };
  }

  async listarSolicitacoesAvaliacao() {
    await delay();
    this.validarAcesso('consultar_solicitacoes_avaliacao');

    return [
      {
        id: 'sol_001',
        protocolo: 'PROT-2026-010',
        municipioId: 'mun_001',
        item: 'Consulta Cardiologia',
        estado: 'Em avaliação',
        versao: 1,
        createdAt: '2026-12-01T09:00:00Z',
        autor: 'Operador Regulação Municipal',
      },
      {
        id: 'sol_002',
        protocolo: 'PROT-2026-011',
        municipioId: 'mun_002',
        item: 'Raio-X Tórax',
        estado: 'Em avaliação',
        versao: 1,
        createdAt: '2026-12-02T10:00:00Z',
        autor: 'Operador Regulação Municipal',
      },
    ];
  }

  async avaliarSolicitacao(
    protocolo: string,
    decisao: 'Autorizar' | 'Retornar' | 'Rejeitar',
    justificativa?: string,
  ) {
    await delay(1000);
    this.validarAcesso('avaliar_solicitacao');

    if ((decisao === 'Retornar' || decisao === 'Rejeitar') &&
        (!justificativa || justificativa.trim().length < 5)) {
      throw this.erro('Justificativa é obrigatória para retorno ou rejeição', 'VALIDATION_ERROR');
    }

    if (Math.random() < 0.1) {
      throw this.erro('Falha ao gravar decisão ou fila', 'WRITE_ERROR');
    }

    let entradaFilaId: string | undefined;
    if (decisao === 'Autorizar') {
      entradaFilaId = `ef_${Date.now()}`;
    }

    return {
      id: `dec_${Date.now()}`,
      solicitacaoId: protocolo,
      protocolo,
      decisao,
      justificativa,
      entradaFilaId,
      autor: this.usuario!.nome,
      data: new Date().toISOString(),
    };
  }
}

export const regulacaoService = new RegulacaoService();
