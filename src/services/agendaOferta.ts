import {
  AgendaOferta,
  VersaoAgenda,
  Usuario,
  Papel,
  Recorte,
  ApiError,
} from '@/types';

const DELAY = 600;

function delay(ms: number = DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class AgendaOfertaService {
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

  async listarAgendas() {
    await delay();
    this.validarAcesso('consultar_agendas');

    return [
      {
        id: 'ao_001',
        unidadeId: 'ue_001',
        competencia: '12/2026',
        versao: 'v1',
        status: 'Recebida',
        protocolo: 'PROT-2026-001',
        arquivo: 'agenda_hgv_novembro_2026.csv',
        versaoAnterior: undefined,
        createdAt: '2026-11-30T08:00:00Z',
        autor: 'Operador Unidade Executante',
      },
      {
        id: 'ao_002',
        unidadeId: 'ue_002',
        competencia: '11/2026',
        versao: 'v2',
        status: 'Aceita',
        protocolo: 'PROT-2026-002',
        arquivo: 'agenda_ubs_centro_outubro_2026.csv',
        versaoAnterior: 'v1',
        createdAt: '2026-10-31T14:00:00Z',
        autor: 'Operador Unidade Executante',
      },
      {
        id: 'ao_003',
        unidadeId: 'ue_003',
        competencia: '12/2026',
        versao: 'v1',
        status: 'Devolvida',
        protocolo: 'PROT-2026-003',
        arquivo: 'agenda_ubs_norte_dezembro_2026.csv',
        versaoAnterior: undefined,
        createdAt: '2026-11-25T10:30:00Z',
        autor: 'Operador Unidade Executante',
      },
    ];
  }

  async enviarAgenda(
    unidadeId: string,
    competencia: string,
    arquivo: File,
    versaoAnterior?: string,
  ) {
    await delay(1000);
    this.validarAcesso('enviar_agenda');

    if (!unidadeId || !competencia || !arquivo) {
      throw this.erro('Campos, formato ou vínculo inválidos', 'VALIDATION_ERROR');
    }

    const ext = arquivo.name.split('.').pop()?.toLowerCase();
    if (!['csv', 'xlsx'].includes(ext || '')) {
      throw this.erro('Arquivo inválido: use CSV ou XLSX', 'INVALID_FILE');
    }

    if (Math.random() < 0.1) {
      throw this.erro('Falha de gravação: transação revertida', 'WRITE_ERROR');
    }

    return {
      id: `ao_${Date.now()}`,
      unidadeId,
      competencia,
      versao: `v${Date.now()}`,
      status: 'Recebida',
      protocolo: `PROT-2026-${Date.now().toString().slice(-6)}`,
      arquivo: arquivo.name,
      versaoAnterior,
      createdAt: new Date().toISOString(),
      autor: this.usuario!.nome,
    };
  }
}

export const agendaOfertaService = new AgendaOfertaService();
