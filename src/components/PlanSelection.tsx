import { motion } from 'motion/react';
import { useAuth, UserPlan } from '../contexts/AuthContext';
import { useTranslation } from '../contexts/TranslationContext';
import BorderGlow from './react-bits/BorderGlow';
import ShinyText from './react-bits/ShinyText';

export const PlanSelection = () => {
  const { updateUserPlan, logout } = useAuth();
  const { t } = useTranslation();

  const handleSelectPlan = async (plan: UserPlan) => {
    await updateUserPlan(plan);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden bg-zinc-950 z-10 w-full cursor-target">
      <div className="mb-12 text-center">
        <ShinyText 
          text={t('plan.title')} 
          className="text-5xl italic font-serif font-medium mb-4 text-white"
          color="#5A5A40"
          shineColor="#D6C5B3"
          speed={3}
        />
        <p className="text-secondary tracking-[0.2em] uppercase text-sm">Desbloqueie o potencial máximo da sua equipe</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        {/* FREE PLAN */}
        <BorderGlow className="bg-[rgba(255,255,255,0.02)]">
          <div className="p-8 flex flex-col h-full items-center text-center">
            <h3 className="text-2xl font-bold mb-2 uppercase tracking-widest text-zinc-300">{t('plan.free')}</h3>
            <p className="text-zinc-500 mb-8">$0 / mês</p>
            <ul className="text-sm text-zinc-400 space-y-4 mb-10 flex-1">
              <li>Métricas básicas</li>
              <li>1 Integração simples</li>
              <li>Acesso limitado à IA</li>
            </ul>
            <button 
              onClick={() => handleSelectPlan('free')}
              className="w-full py-4 rounded-full border border-zinc-700 hover:bg-zinc-800 transition-colors uppercase tracking-[0.2em] text-xs font-bold"
            >
              {t('plan.select')} {t('plan.free')}
            </button>
          </div>
        </BorderGlow>

        {/* PRO PLAN */}
        <BorderGlow className="bg-[rgba(90,90,64,0.1)]">
          <div className="p-8 flex flex-col h-full items-center text-center relative border border-primary/20 rounded-3xl">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] px-4 py-1 rounded-full uppercase tracking-widest font-bold font-mono">Recomendado</div>
            <h3 className="text-2xl font-bold mb-2 uppercase tracking-widest text-primary">{t('plan.pro')}</h3>
            <p className="text-primary/60 mb-8">$49 / mês</p>
            <ul className="text-sm text-zinc-300 space-y-4 mb-10 flex-1">
              <li>Dashboards avançados</li>
              <li>Integrações ilimitadas</li>
              <li>Geração por IA padrão</li>
            </ul>
            <button 
              onClick={() => handleSelectPlan('pro')}
              className="w-full py-4 rounded-full bg-primary text-white hover:bg-primary-container transition-colors uppercase tracking-[0.2em] text-xs font-bold shadow-[0_0_20px_rgba(90,90,64,0.3)]"
            >
              {t('plan.select')} {t('plan.pro')}
            </button>
          </div>
        </BorderGlow>

        {/* MAX PLAN */}
        <BorderGlow className="bg-[rgba(255,255,255,0.02)]">
          <div className="p-8 flex flex-col h-full items-center text-center">
            <h3 className="text-2xl font-bold mb-2 uppercase tracking-widest text-purple-400">{t('plan.max')}</h3>
            <p className="text-purple-500/60 mb-8">$199 / mês</p>
            <ul className="text-sm text-zinc-400 space-y-4 mb-10 flex-1">
              <li>Automação complexa de fluxo</li>
              <li>Equipe de Inteligência</li>
              <li>IA Avançada + API customizada</li>
            </ul>
            <button 
              onClick={() => handleSelectPlan('max')}
              className="w-full py-4 rounded-full border border-purple-900/50 hover:bg-purple-900/20 text-purple-400 transition-colors uppercase tracking-[0.2em] text-xs font-bold"
            >
              {t('plan.select')} {t('plan.max')}
            </button>
          </div>
        </BorderGlow>
      </div>
      
      <button 
        onClick={logout} 
        className="mt-12 text-zinc-500 hover:text-white transition-colors text-xs uppercase tracking-widest"
      >
        Sair
      </button>
    </div>
  );
};
