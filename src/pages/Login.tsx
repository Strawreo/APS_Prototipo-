import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { User, Shield, Building2, BarChart3 } from 'lucide-react';

const PAPEIS = [
  { value: 'operador_regulacao' as const, label: 'Operador da Regulação Municipal', recorte: 'municipal' as const },
  { value: 'operador_unidade' as const, label: 'Operador da Unidade Executante', recorte: 'regional' as const },
  { value: 'operador_central' as const, label: 'Operador da Central / GERES', recorte: 'estadual' as const },
  { value: 'operador_gramb' as const, label: 'Operador GRAMB / GERES', recorte: 'estadual' as const },
  { value: 'responsavel_carga' as const, label: 'Responsável pela Carga de Dados', recorte: 'estadual' as const },
];

export default function Login() {
  const [papel, setPapel] = useState<typeof PAPEIS[number]['value']>('operador_regulacao');
  const [recorte, setRecorte] = useState<'municipal' | 'regional' | 'estadual'>('municipal');
  const [nome, setNome] = useState('');
  const [unidade, setUnidade] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const papelSelecionado = PAPEIS.find((p) => p.value === papel)!;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(papel, papelSelecionado.recorte, nome || undefined, unidade || undefined);
      navigate('/dashboard');
    } catch (e: any) {
      setError(e.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <div className="flex-1 flex flex-col justify-center p-8 md:p-16">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
            <User className="text-white" />
          </div>
          <span className="text-2xl font-bold text-gray-900">GRAMB</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sistema de Regulação Ambulatorial</h1>
        <p className="text-gray-600 mb-8">Protótipo do sistema de gestão da oferta e regulação ambulatorial (SUS).</p>

        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Papel / Ator</label>
            <select
              value={papel}
              onChange={(e) => setPapel(e.target.value as typeof papel)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
            >
              {PAPEIS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Recorte</label>
            <select
              value={recorte}
              onChange={(e) => setRecorte(e.target.value as typeof recorte)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
            >
              <option value="municipal">Municipal</option>
              <option value="regional">Regional</option>
              <option value="estadual">Estadual</option>
            </select>
            <p className="text-xs text-gray-500">{papelSelecionado.recorte} (recomendado para este papel)</p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Nome do Operador</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: Maria da Silva"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Unidade (opcional)</label>
            <input
              type="text"
              value={unidade}
              onChange={(e) => setUnidade(e.target.value)}
              placeholder="Ex: UBS Centro"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary"
          >
            {loading ? 'Entrando...' : 'Acessar Sistema'}
          </button>
        </form>

        <div className="mt-8 flex items-center gap-2 text-xs text-gray-500">
          <Shield className="h-3 w-3" />
          <span>Acesso controlado por papel e recorte (validarAcesso)</span>
        </div>
      </div>

      <div className="flex-1 bg-primary-600 hidden md:flex flex-col justify-center items-center p-8 text-white">
        <div className="space-y-8 max-w-xl">
          <div className="flex items-start gap-4">
            <BarChart3 className="w-8 h-8 text-primary-200" />
            <div>
              <h3 className="text-lg font-semibold">Gestão da Oferta</h3>
              <p className="text-primary-100 text-sm">Registro e revisão de ofertas de vagas ambulatoriais (CU13).</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Building2 className="w-8 h-8 text-primary-200" />
            <div>
              <h3 className="text-lg font-semibold">Regulação de Agendamentos</h3>
              <p className="text-primary-100 text-sm">Desmarcação com reaproveitamento de vagas e cotas (CU11).</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <User className="w-8 h-8 text-primary-200" />
            <div>
              <h3 className="text-lg font-semibold">Desfechos e Pendências</h3>
              <p className="text-primary-100 text-sm">Registro de resultado (Realizado/Falta) e gestão de pendências (CU12, CU14).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
