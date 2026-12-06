import LogoGramb from '@/assets/logo-gramb.svg';

export function LoginHero() {
  return (
    <div className="space-y-3 mb-8">
      <div className="flex items-center gap-2.5">
        <img src={LogoGramb} alt="GRAMB" className="h-8 w-auto" />
        <span className="text-xl font-bold text-slate-900 tracking-tight">GRAMB</span>
      </div>
      <h1 className="text-2xl font-bold text-blue-900">Sistema de Regulação Ambulatorial</h1>
      <p className="text-sm text-slate-500 leading-relaxed">
        Protótipo do sistema de gestão da oferta e regulação ambulatorial (SUS).
      </p>
    </div>
  );
}
