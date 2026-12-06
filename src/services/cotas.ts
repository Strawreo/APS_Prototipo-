import {
  Cota,
  MovimentacaoCota,
  Usuario,
  Papel,
  Recorte,
  ApiError,
} from '@/types';

const DELAY = 600;

function delay(ms: number = DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class CotasService {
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

  async listarCotas(filtro?: { item?: string; geresId?: string }) {
    await delay();
    this.validarAcesso('consultar_cotas');

    const mock: Cota[] = [
      {
        id: 'cota_001',
        geresId: 'geres_001',
        municipioId: 'mun_001',
        item: 'Consulta Cardiologia',
        saldoDistribuivel: 100,
        saldoUtilizado: 40,
      },
      {
        id: 'cota_002',
        geresId: 'geres_001',
        municipioId: 'mun_002',
        item: 'Raio-X Tórax',
        saldoDistribuivel: 80,
        saldoUtilizado: 80,
      },
      {
        id: 'cota_003',
        geresId: 'geres_002',
        municipioId: undefined,
        item: 'Consulta Pediatria',
        saldoDistribuivel: 60,
        saldoUtilizado: 10,
      },
    ];

    let resultado = mock;
    if (filtro?.item) {
      resultado = resultado.filter((c) => c.item.includes(filtro.item!));
    }
    if (filtro?.geresId) {
      resultado = resultado.filter((c) => c.geresId === filtro.geresId);
    }

    return resultado;
  }

  async remanejarCota(
    cotaOrigemId: string,
    cotaDestinoId: string,
    quantidade: number,
    justificativa: string,
  ) {
    await delay(1000);
    this.validarAcesso('remanejar_cota');

    if (!justificativa || justificativa.trim().length < 5) {
      throw this.erro('Justificativa é obrigatória para remanejamento', 'VALIDATION_ERROR');
    }

    if (quantidade <= 0) {
      throw this.erro('Quantidade deve ser maior que zero', 'VALIDATION_ERROR');
    }

    if (Math.random() < 0.1) {
      throw this.erro('Saldo insuficiente, conflito ou nível inválido', 'BUSINESS_RULE_ERROR');
    }

    return {
      id: `mov_${Date.now()}`,
      cotaOrigemId,
      cotaDestinoId,
      quantidade,
      justificativa,
      autor: this.usuario!.nome,
      data: new Date().toISOString(),
    };
  }
}

export const cotasService = new CotasService();
