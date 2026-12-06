import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { User, Shield, Clock } from 'lucide-react';
import LogoGramb from '@/assets/logo-gramb.svg';

const PAPEIS = [
  { value: 'operador_regulacao' as const, label: 'Operador da Regulação Municipal', recorte: 'municipal' as const },
  { value: 'operador_unidade' as const, label: 'Operador da Unidade Executante', recorte: 'regional' as const },
  { value: 'operador_central' as const, label: 'Operador da Central / GERES', recorte: 'estadual' as const },
  { value: 'operador_gramb' as const, label: 'Operador GRAMB / GERES', recorte: 'estadual' as const },
  { value: 'responsavel_carga' as const, label: 'Responsável pela Carga de Dados', recorte: 'estadual' as const },
];

const RECORTES = [
  { value: 'municipal' as const, label: 'Municipal' },
  { value: 'regional' as const, label: 'Regional' },
  { value: 'estadual' as const, label: 'Estadual' },
];

const schema = z.object({
  papel: z.string().min(1, 'Selecione um papel / ator'),
  recorte: z.string().min(1, 'Selecione um recorte'),
  nome: z.string().min(1, 'Informe o nome do operador'),
  unidade: z.string().optional(),
});

interface LoginFormProps {
  onSuccess?: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [submitted, setSubmitted] = useState<{
    papel: string;
    recorte: string;
    nome: string;
    unidade: string;
  } | null>(null);
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      papel: 'operador_central',
      recorte: 'estadual',
      nome: '',
      unidade: '',
    },
  });

  const papelSelecionado = PAPEIS.find((p) => p.value === form.getValues('papel'))!;
  const recorteSelecionado = RECORTES.find((r) => r.value === form.getValues('recorte'))!;

  const handleSubmit = async (values: z.infer<typeof schema>) => {
    setSubmitted({
      papel: values.papel,
      recorte: values.recorte,
      nome: values.nome,
      unidade: values.unidade || '',
    });
    try {
      await login(values.papel, values.recorte, values.nome || undefined, values.unidade || undefined);
      onSuccess?.();
      navigate('/dashboard');
    } catch (e: any) {
      // Error is handled by the auth context / page level
    }
  };

  const selectClasses = 'block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white cursor-pointer appearance-none';

  const inputClasses = 'block w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:opacity-50 bg-white';

  const btnPrimaryClasses = 'inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm hover:shadow-md';

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5 max-w-md">
      {/* Papel / Ator */}
      <div className="space-y-2">
        <label htmlFor="papel" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Papel / Ator
        </label>
        <select
          id="papel"
          {...form.register('papel')}
          className={selectClasses}
        >
          {PAPEIS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {/* Recorte */}
      <div className="space-y-2">
        <label htmlFor="recorte" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Recorte
        </label>
        <select
          id="recorte"
          {...form.register('recorte')}
          className={selectClasses}
        >
          {RECORTES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
          {recorteSelecionado.value} (recomendado para este papel)
        </span>
      </div>

      {/* Nome do Operador */}
      <div className="space-y-2">
        <label htmlFor="nome" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Nome do Operador
        </label>
        <input
          id="nome"
          type="text"
          {...form.register('nome')}
          placeholder="Ex: Maria da Silva"
          className={inputClasses}
        />
        {form.formState.errors.nome && (
          <span className="text-xs text-red-600">{form.formState.errors.nome.message}</span>
        )}
      </div>

      {/* Unidade (opcional) */}
      <div className="space-y-2">
        <label htmlFor="unidade" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Unidade (opcional)
        </label>
        <input
          id="unidade"
          type="text"
          {...form.register('unidade')}
          placeholder="Ex: UBS Centro"
          className={inputClasses}
        />
      </div>

      {/* Botão principal */}
      <button
        type="submit"
        disabled={form.formState.isSubmitting || isLoading}
        className={`${btnPrimaryClasses} w-full`}
      >
        {form.formState.isSubmitting || isLoading ? 'Acessando...' : 'Acessar Sistema'}
      </button>
    </form>
  );
}
