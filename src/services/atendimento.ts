import {
  Solicitacao,
  Vaga,
  AgendamentoNova,
  Usuario,
  Papel,
  Recorte,
  ApiError,
} from '@/types';

const DELAY = 600;

function delay(ms: number = DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class AtendimentoService {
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

  async listarSolicitacoes() {
    await delay();
    this.validarAcesso('consultar_solicitacoes');

    return [
      {
        id: 'sol_001',
        protocolo: 'PROT-2026-010',
        municipioId: 'mun_001',
        item: 'Consulta Cardiologia',
        estado: 'Autorizada',
        versao: 1,
        createdAt: '2026-12-01T09:00:00Z',
        autor: 'Operador Regulação Municipal',
      },
      {
        id: 'sol_002',
        protocolo: 'PROT-2026-011',
        municipioId: 'mun_002',
        item: 'Raio-X Tórax',
        estado: 'Autorizada',
        versao: 1,
        createdAt: '2026-12-02T10:00:00Z',
        autor: 'Operador Regulação Municipal',
      },
    ];
  }

  async criarSolicitacao(
    municipioId: string,
    item: string,
    dadosEncaminhamento: string,
    protocoloExistente?: string,
  ) {
    await delay(1000);
    this.validarAcesso('criar_solicitacao');

    if (!municipioId || !item || !dadosEncaminhamento) {
      throw this.erro('Campos inválidos', 'VALIDATION_ERROR');
    }

    if (Math.random() < 0.1) {
      throw this.erro('Falha na gravação ou estado incompatível', 'WRITE_ERROR');
    }

    return {
      id: `sol_${Date.now()}`,
      protocolo: protocoloExistente || `PROT-2026-${Date.now().toString().slice(-6)}`,
      municipioId,
      item,
      estado: 'Em avaliação',
      versao: protocoloExistente ? 2 : 1,
      createdAt: new Date().toISOString(),
      autor: this.usuario!.nome,
    };
  }

  async listarVagas(filtro?: { item?: string; disponivel?: boolean }) {
    await delay();
    this.validarAcesso('consultar_vagas');

    const mock: Vaga[] = [
      { id: 'vaga_001', ofertaId: 'of_001', horario: '08:00', disponivel: true },
      { id: 'vaga_002', ofertaId: 'of_001', horario: '09:00', disponivel: true },
      { id: 'vaga_003', ofertaId: 'of_001', horario: '10:00', disponivel: false },
      { id: 'vaga_004', ofertaId: 'of_002', horario: '07:00', disponivel: true },
    ];

    let resultado = mock;
    if (filtro?.item) {
      resultado = resultado.filter((v) => v.id.includes(filtro.item!));
    }
    if (filtro?.disponivel !== undefined) {
      resultado = resultado.filter((v) => v.disponivel === filtro.disponivel);
    }

    return resultado;
  }

  async listarCotasDisponiveis(filtro?: { item?: string }) {
    await delay();
    this.validarAcesso('consultar_cotas_disponiveis');

    return [
      { id: 'cota_001', item: 'Consulta Cardiologia', saldoDisponivel: 10 },
      { id: 'cota_002', item: 'Raio-X Tórax', saldoDisponivel: 0 },
    ];
  }

  async agendarVaga(
    solicitacaoId: string,
    vagaId: string,
    cotaId: string,
  ) {
    await delay(1000);
    this.validarAcesso('agendar_vaga');

    const vagas = await this.listarVagas();
    const vaga = vagas.find((v) => v.id === vagaId);
    if (!vaga || !vaga.disponivel) {
      throw this.erro('Sem vaga compatível', 'NO_VAGA_AVAILABLE');
    }

    if (Math.random() < 0.1) {
      throw this.erro('Conflito, vaga ocupada, cota insuficiente ou fila inelegível', 'CONFLICT_ERROR');
    }

    return {
      id: `ag_${Date.now()}`,
      solicitacaoId,
      vagaId,
      cotaId,
      protocolo: `PROT-2026-${Date.now().toString().slice(-6)}`,
      data: new Date().toISOString().split('T')[0],
      hora: vaga.horario,
      local: 'Hospital Getúlio Vargas',
    };
  }
}

export const atendimentoService = new AtendimentoService();
