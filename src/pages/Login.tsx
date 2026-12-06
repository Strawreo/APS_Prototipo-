import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { LoginHero } from '@/components/login/LoginHero';
import { LoginForm } from '@/components/login/LoginForm';
import { TrustBar } from '@/components/login/TrustBar';
import { ModuleCard } from '@/components/login/ModuleCard';

export default function Login() {
  const navigate = useNavigate();
  const { isLoading } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const handleLoginSuccess = () => {
    setError(null);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 text-slate-900 flex flex-col lg:flex-row">
      {/* Coluna principal: identidade, acesso, confiança e módulos */}
      <main className="flex-1 flex flex-col justify-center px-4 py-8 sm:px-6 md:px-10 lg:px-14">
        <div className="w-full max-w-2xl mx-auto space-y-6">
          {/* Identidade / Cabeçalho */}
          <LoginHero />

          {/* Card principal de acesso */}
          <section
            aria-labelledby="acesso-sistema-heading"
            className="bg-white border border-slate-200/90 rounded-2xl shadow-sm ring-1 ring-slate-900/5 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-100">
              <h2
                id="acesso-sistema-heading"
                className="text-xs font-bold text-blue-900 uppercase tracking-wider"
              >
                Acesso ao Sistema
              </h2>
              {isLoading && (
                <span className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                  Autenticando...
                </span>
              )}
            </div>

            <LoginForm onSuccess={handleLoginSuccess} />

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
              >
                <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}
          </section>

          {/* Faixa de governança e confiança */}
          <section aria-label="Garantias do sistema">
            <TrustBar />
          </section>

          {/* Módulos principais (CU11 a CU14) */}
          <section aria-labelledby="modulos-sistema-heading" className="pt-1">
            <div className="flex items-center justify-between mb-3">
              <h3
                id="modulos-sistema-heading"
                className="text-xs font-bold text-slate-600 uppercase tracking-wider"
              >
                Módulos do Sistema
              </h3>
              <span className="text-xs text-slate-400">Regulação Ambulatorial (SUS)</span>
            </div>
            <ModuleCard />
          </section>
        </div>
      </main>

      {/* Coluna lateral informativa (desktop) */}
      <aside
        aria-label="Informações institucionais do GRAMB"
        className="hidden lg:flex lg:w-[420px] xl:w-[460px] shrink-0 bg-white border-l border-slate-200 flex-col justify-center p-10 xl:p-12"
      >
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-xs font-semibold">
            SUS • Gestão da Oferta e Regulação
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-blue-950 tracking-tight">
              Bem-vindo ao GRAMB
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Protótipo do sistema de gestão da oferta e regulação ambulatorial (SUS).
              Selecione seu papel e recorte para acessar as funcionalidades disponíveis.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-2">
            <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-100 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
                  Operadores
                </div>
                <div className="text-sm font-semibold text-blue-950 mt-0.5">
                  Acesso por papel e unidade
                </div>
              </div>
              <span className="text-xs font-bold text-blue-800 bg-white border border-blue-200 px-2.5 py-1 rounded-lg">
                5 perfis
              </span>
            </div>

            <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">
                  Casos de Uso
                </div>
                <div className="text-sm font-semibold text-indigo-950 mt-0.5">
                  Oferta, agendamento e desfechos
                </div>
              </div>
              <span className="text-xs font-bold text-indigo-800 bg-white border border-indigo-200 px-2.5 py-1 rounded-lg">
                CU11 a CU16
              </span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                  Segurança
                </div>
                <div className="text-sm font-semibold text-emerald-950 mt-0.5">
                  Rastreabilidade e transações seguras
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-white border border-emerald-200 px-2.5 py-1 rounded-lg">
                Auditoria
              </span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}