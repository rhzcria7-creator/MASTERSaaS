import { motion } from 'motion/react';
import { 
  Building2, 
  ArrowRight,
  Plus,
  TrendingUp,
  Layout
} from 'lucide-react';
import { MetricCard } from './BaseLayout';
import ShinyText from './react-bits/ShinyText';
import BorderGlow from './react-bits/BorderGlow';
import LogoLoop from './react-bits/LogoLoop';
import FlowingMenu from './react-bits/FlowingMenu';
import { useTranslation } from '../contexts/TranslationContext';
import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { subscribeToLeads, Lead, addLead } from '../services/leadService';

const ecosystemItems = [
  <div key="1" className="flex items-center gap-4 text-white/40 font-mono tracking-widest">SLACK</div>,
  <div key="2" className="flex items-center gap-4 text-white/40 font-mono tracking-widest">GITHUB</div>,
  <div key="3" className="flex items-center gap-4 text-white/40 font-mono tracking-widest">SUPABASE</div>,
  <div key="4" className="flex items-center gap-4 text-white/40 font-mono tracking-widest">VERCEL</div>,
  <div key="5" className="flex items-center gap-4 text-white/40 font-mono tracking-widest">SALESFORCE</div>,
];

const menuItems = [
  { text: 'Sequence Manager', link: '#' },
  { text: 'Node Architecture', link: '#' },
  { text: 'Flow Matrix', link: '#' },
  { text: 'Sync Engine', link: '#' },
];

export const Dashboard = ({ onProjectClick }: { onProjectClick: (id: string) => void }) => {
  const { t } = useTranslation();
  const { profile, user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.uid) {
      const unsubscribe = subscribeToLeads(user.uid, (data) => {
        setLeads(data);
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
        setLoading(false);
    }
  }, [user]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-12 max-w-6xl mx-auto w-full px-6 py-12 pb-44"
    >
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-6">
        <div className="flex-1 w-full flex flex-col gap-2 cursor-target">
          <ShinyText 
            text="QCRM" 
            className="text-7xl sm:text-8xl italic font-serif font-black tracking-tighter"
            color="#ffffff"
            shineColor="#D6C5B3"
            speed={3}
          />
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-secondary">
            <span>{t('login.subtitle')}</span>
          </div>
        </div>
        <button 
           onClick={() => {
              if (user) {
                  addLead(user.uid, {
                      name: "Novo Cliente",
                      phase: "Descoberta"
                  });
              }
          }}
          className="bg-primary hover:bg-primary-container text-white font-bold px-10 py-5 rounded-full shadow-[0_10px_40px_rgba(90,90,64,0.3)] hover:translate-y-[-2px] transition-all flex items-center gap-3 text-xs uppercase tracking-[0.2em] group cursor-target pointer-events-auto z-50 relative"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" />
          {t('dashboard.new_deployment')}
        </button>
      </header>

      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-6 overflow-hidden shadow-inner">
        <LogoLoop items={ecosystemItems} speed={30} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <BorderGlow className="h-full">
          <MetricCard 
            title={t('dashboard.pipeline')} 
            value={leads.length.toString()} 
            subtitle="Leads ativos" 
            icon={TrendingUp}
            className="bg-transparent border-0 shadow-none h-full"
          />
        </BorderGlow>
        <BorderGlow className="h-full">
          <MetricCard 
            title={t('dashboard.active')} 
            value="98.5%" 
            subtitle="Uptime" 
            icon={Layout}
            className="bg-transparent border-0 shadow-none h-full"
          />
        </BorderGlow>
        <BorderGlow className="h-full">
          <MetricCard 
            title={t('dashboard.flow')} 
            value="24" 
            subtitle="Flows ativos" 
            icon={Plus}
            className="bg-transparent border-0 shadow-none h-full"
          />
        </BorderGlow>
        <BorderGlow className="h-full">
          <MetricCard 
            title={t('dashboard.partners')} 
            value="12" 
            subtitle="Integrações" 
            icon={Building2}
            className="bg-transparent border-0 shadow-none h-full"
          />
        </BorderGlow>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <BorderGlow className="h-full relative z-10 w-full">
            <div className="w-full flex flex-col h-full bg-zinc-950/20 backdrop-blur-sm cursor-target relative z-20">
              <div className="px-8 py-6 border-b border-white/5">
                <h3 className="text-2xl font-medium text-white font-serif italic">Operational Matrix</h3>
              </div>
              
              <div className="flex flex-col">
                {loading ? (
                    <div className="p-10 text-center text-white/50">Carregando...</div>
                ) : leads.length === 0 ? (
                    <div className="p-16 text-center text-white/50 flex flex-col items-center gap-4">
                        <p>Nenhum lead ainda.</p>
                        <button onClick={() => {
                            if (user) {
                                addLead(user.uid, {
                                    name: "Novo Cliente Exemplar",
                                    phase: "Prospecção"
                                });
                            }
                        }} className="text-primary underline">Criar um Lead Exemplo Automaticamente</button>
                    </div>
                ) : (
                    leads.map((lead) => (
                      <div 
                        key={lead.id}
                        onClick={() => onProjectClick(lead.id)}
                        className="group flex items-center justify-between px-8 py-6 border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-all cursor-target pointer-events-auto"
                      >
                        <div className="flex items-center gap-6">
                          <div className="w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner transition-transform group-hover:scale-110 bg-zinc-800 border-white/10 text-white/50">
                            <Building2 size={24} />
                          </div>
                          <div>
                            <div className="text-xl font-bold text-white mb-1 tracking-tight group-hover:text-primary transition-colors">{lead.name}</div>
                            <div className="text-xs text-white/30 flex items-center gap-3 font-semibold uppercase tracking-widest">
                              <span>{lead.phase}</span>
                            </div>
                          </div>
                        </div>
                        <div className="opacity-20 group-hover:opacity-100 transition-all group-hover:translate-x-1">
                          <ArrowRight size={24} className="text-primary" />
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </BorderGlow>
        </div>

        <div className="lg:col-span-1">
          <BorderGlow className="h-full">
            <div className="p-10 h-full bg-zinc-950/20 backdrop-blur-sm flex flex-col relative z-20 cursor-target w-full pointer-events-auto">
              <h3 className="text-2xl font-medium text-white font-serif italic mb-10 border-b border-white/10 pb-6 flex items-center gap-4">
                <Layout className="text-primary" /> System
              </h3>
              <div className="flex-grow">
                <FlowingMenu items={menuItems} />
              </div>
            </div>
          </BorderGlow>
        </div>
      </div>
    </motion.div>
  );
};
