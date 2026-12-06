import {
  Agendamento,
  Oferta,
  Pendencia,
  Importacao,
  Usuario,
  Papel,
  Recorte,
  ApiError,
} from '@/types';

const DELAY = 600;

function delay(ms: number = DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class ApiService {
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

  async login(papel: Papel, recorte: Recorte, nome?: string, unidade?: string) {
    await delay(500);
    this.usuario = {
      id: `user_${Date.now()}`,
      nome: nome || `${papel} ${recorte}`,
      papel,
      recorte,
      unidade,
    };
    return this.usuario;
  }

  async logout() {
    await delay(300);
    this.usuario = null;
  }

  async getAgendamentos(filtro?: { status?: string; item?: string }) {
    await delay();
    this.validarAcesso('consultar_agendamentos');
    const mock: Agendamento[] = [
      {
        id: 'ag_001',
        paciente: 'Maria da Silva',
        cpf: '123.456.789-00',
        item: 'Consulta Cardiologia',
        unidade: 'UBS Centro',
        data: '2026-12-10',
        hora: '08:00',
        status: 'agendado',
        createdAt: '2026-12-01T08:00:00Z',
        updatedAt: '2026-12-01T08:00:00Z',
      },
      {
        id: 'ag_002',
        paciente: 'João Pereira',
        cpf: '987.654.321-00',
        item: 'Raio-X Tórax',
        unidade: 'UBS Norte',
        data: '2026-12-10',
        hora: '09:30',
        status: 'agendado',
        createdAt: '2026-12-01T09:00:00Z',
        updatedAt: '2026-12-01T09:00:00Z',
      },
      {
        id: 'ag_003',
        paciente: 'Ana Costa',
        cpf: '111.222.333-44',
        item: 'Consulta Pediatria',
        unidade: 'UBS Centro',
        data: '2026-12-11',
        hora: '14:00',
        status: 'agendado',
        createdAt: '2026-12-02T14:00:00Z',
        updatedAt: '2026-12-02T14:00:00Z',
      },
    ];
    let resultado = mock;
    if (filtro?.status) resultado = resultado.filter((a) => a.status === filtro.status);
    if (filtro?.item) resultado = resultado.filter((a) => a.item.includes(filtro.item!));
    return resultado;
  }

  async desmarcarAgendamento(id: string, motivo: string) {
    await delay();
    this.validarAcesso('desmarcar_agendamento');
    if (Math.random() < 0.1) {
      throw this.erro('Falha de gravação: transação revertida', 'WRITE_ERROR');
    }
    return { id, status: 'cancelado', motivo, desfecho: 'Cancelado', data: new Date().toISOString() };
  }

  async getDesfechos() {
    await delay();
    this.validarAcesso('consultar_desfechos');
    return [];
  }

  async registrarDesfecho(agendamentoId: string, resultado: 'Realizado' | 'Falta', justificativa: string) {
    await delay();
    this.validarAcesso('registrar_desfecho');
    if (!justificativa && resultado === 'Falta') {
      throw this.erro('Justificativa é obrigatória para resultado Falta', 'VALIDATION_ERROR');
    }
    if (Math.random() < 0.1) {
      throw this.erro('Falha de gravação: estado e histórico revertidos', 'WRITE_ERROR');
    }
    return {
      id: `df_${Date.now()}`,
      agendamentoId,
      resultado,
      justificativa,
      autor: this.usuario!.nome,
      data: new Date().toISOString(),
    };
  }

  async getOfertas() {
    await delay();
    this.validarAcesso('consultar_ofertas');
    return [
      {
        id: 'of_001',
        versao: 'v2026.1',
        item: 'Consulta Cardiologia',
        horarios: ['08:00', '09:00', '10:00'],
        vagas: 30,
        vagasDisponiveis: 12,
        status: 'ativa',
        createdAt: '2026-11-01T00:00:00Z',
        autor: 'Central GERES',
      },
    ];
  }

  async registrarOferta(versao: string, item: string, horarios: string[]) {
    await delay();
    this.validarAcesso('registrar_oferta');
    if (Math.random() < 0.1) {
      throw this.erro('Falha ao gravar oferta e vagas', 'WRITE_ERROR');
    }
    return {
      id: `of_${Date.now()}`,
      versao,
      item,
      horarios,
      vagas: horarios.length * 10,
      vagasDisponiveis: horarios.length * 10,
      status: 'ativa',
      createdAt: new Date().toISOString(),
      autor: this.usuario!.nome,
    };
  }

  async getPendencias() {
    await delay();
    this.validarAcesso('consultar_pendencias');
    return [];
  }

  async abrirPendencia(entradaId: string, tipo: 'cadastral' | 'clinica', descricao: string, responsavel: string) {
    await delay();
    this.validarAcesso('abrir_pendencia');
    if (Math.random() < 0.1) {
      throw this.erro('Pendência aberta com o mesmo tipo', 'DUPLICATE_PENDENCIA');
    }
    return {
      id: `pe_${Date.now()}`,
      entradaId,
      tipo,
      descricao,
      responsavel,
      status: 'aberta',
      createdAt: new Date().toISOString(),
      autor: this.usuario!.nome,
    };
  }

  async concluirPendencia(id: string, resultado: string, acao: 'concluir' | 'encaminhar') {
    await delay();
    this.validarAcesso('concluir_pendencia');
    if (Math.random() < 0.1) {
      throw this.erro('Falha de gravação: histórico mantido', 'WRITE_ERROR');
    }
    return { id, resultado, acao, status: acao === 'encaminhar' ? 'encaminhada' : 'concluida' };
  }

  async getImportacoes() {
    await delay();
    this.validarAcesso('consultar_importacoes');
    return [];
  }

  async importarDados(arquivo: File, resolucao: 'substituir' | 'manter') {
    await delay(1200);
    this.validarAcesso('importar_dados');
    const ext = arquivo.name.split('.').pop()?.toLowerCase();
    if (!['csv', 'xlsx'].includes(ext || '')) {
      throw this.erro('Arquivo inválido: use CSV ou XLSX', 'INVALID_FILE');
    }
    if (Math.random() < 0.1) {
      throw this.erro('Conflito de origem não resolvido: publicação bloqueada', 'CONFLICT_ERROR');
    }
    return {
      id: `imp_${Date.now()}`,
      arquivo: arquivo.name,
      quantidade: 42,
      status: 'publicada',
      autor: this.usuario!.nome,
      data: new Date().toISOString(),
    };
  }

  async getHistoricoImportacoes(inicio: string, fim: string) {
    await delay();
    this.validarAcesso('consultar_historico');
    return [
      {
        id: 'h_001',
        arquivo: 'carga_novembro_2026.csv',
        periodo: `${inicio} a ${fim}`,
        origem: 'Central Municipal',
        quantidade: 150,
        status: 'publicada',
        autor: 'Responsável Carga',
        data: '2026-11-30T10:00:00Z',
      },
    ];
  }
}

export const api = new ApiService();
