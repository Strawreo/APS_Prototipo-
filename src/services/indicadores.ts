import {
  Indicador,
  Usuario,
  Papel,
  Recorte,
  ApiError,
} from '@/types';

const DELAY = 600;

function delay(ms: number = DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class IndicadoresService {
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

  async getIndicadores(filtro?: { item?: string; competencia?: string }) {
    await delay();
    this.validarAcesso('consultar_indicadores');

    const mock: Indicador[] = [
      {
        id: 'ind_001',
        nome: 'Vagas Ofertadas',
        valor: 150,
        unidade: 'Hospital Getúlio Vargas',
        competencia: '12/2026',
        fonte: 'Central GERES',
        atualizadoEm: '2026-12-05T10:00:00Z',
        ultimaVersaoCompleta: true,
      },
      {
        id: 'ind_002',
        nome: 'Taxa de Ocupação',
        valor: 78,
        unidade: 'Hospital Getúlio Vargas',
        competencia: '12/2026',
        fonte: 'Central GERES',
        atualizadoEm: '2026-12-05T10:00:00Z',
        ultimaVersaoCompleta: true,
      },
      {
        id: 'ind_003',
        nome: 'Desmarcações Reaproveitadas',
        valor: 23,
        unidade: 'UBS Centro',
        competencia: '12/2026',
        fonte: 'Regulação Municipal',
        atualizadoEm: '2026-12-05T09:00:00Z',
        ultimaVersaoCompleta: true,
      },
      {
        id: 'ind_004',
        nome: 'Pendências em Aberto',
        valor: 3,
        unidade: 'GRAMB',
        competencia: '12/2026',
        fonte: 'GRAMB',
        atualizadoEm: '2026-12-05T08:00:00Z',
        ultimaVersaoCompleta: true,
      },
      {
        id: 'ind_005',
        nome: 'Falta de Insumo',
        valor: null,
        unidade: 'UBS Norte',
        competencia: '11/2026',
        fonte: 'Unidade Executante',
        atualizadoEm: '2026-11-30T17:00:00Z',
        ultimaVersaoCompleta: false,
      },
    ];

    let resultado = mock;
    if (filtro?.item) {
      resultado = resultado.filter((i) => i.nome.includes(filtro.item!));
    }
    if (filtro?.competencia) {
      resultado = resultado.filter((i) => i.competencia === filtro.competencia);
    }

    if (resultado.length === 0) {
      throw this.erro('Sem linhas no recorte informado', 'NO_DATA_IN_SCOPE');
    }

    return resultado;
  }

  async getUltimaVersaoCompleta(competencia: string) {
    await delay();
    this.validarAcesso('consultar_indicadores');
    if (Math.random() < 0.1) {
      throw this.erro('Sem versão completa publicada para esta competência', 'NO_COMPLETE_VERSION');
    }
    return {
      competencia,
      publicadaEm: '2026-12-01T00:00:00Z',
      origem: 'Central GERES',
      totalIndicadores: 12,
    };
  }
}

export const indicadoresService = new IndicadoresService();
