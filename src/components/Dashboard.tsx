import { motion } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Plus,
  Copy,
  Settings,
  TrendingUp,
  Handshake,
  TrendingDown,
  Slack,
  Github,
  Database,
  Globe,
  Monitor,
  Cpu,
  Layers,
  Zap,
  Layout
} from 'lucide-react';
import { DesktopNav, MetricCard } from './BaseLayout';
import ShinyText from './react-bits/ShinyText';
import BorderGlow from './react-bits/BorderGlow';
import LogoLoop from './react-bits/LogoLoop';
import FlowingMenu from './react-bits/FlowingMenu';
import { useTranslation } from '../contexts/TranslationContext';

const projects = [
  { 
    id: 1, 
    name: 'Acme Corp HQ', 
    phase: 'Phase 2 Design', 
    updated: '2h ago', 
    views: '1.2k', 
    clicks: '34',
    color: 'primary' 
  },
  { 
    id: 2, 
    name: 'Stark Ind Tower', 
    phase: 'Initial Pitch', 
    updated: '1d ago', 
    views: '856', 
    clicks: '12',
    color: 'tertiary' 
  },
  { 
    id: 3, 
    name: 'Wayne Manor Renovation', 
    phase: 'Contract Review', 
    updated: '3d ago', 
    views: '42', 
    clicks: '3',
    color: 'secondary' 
  },
];

const ecosystemItems = [
  <div key="1" className="flex items-center gap-4 text-white/40 font-mono tracking-widest"><Slack size={18}/> SLACK</div>,
  <div key="2" className="flex items-center gap-4 text-white/40 font-mono tracking-widest"><Github size={18}/> GITHUB</div>,
  <div key="3" className="flex items-center gap-4 text-white/40 font-mono tracking-widest"><Database size={18}/> SUPABASE</div>,
  <div key="4" className="flex items-center gap-4 text-white/40 font-mono tracking-widest"><Globe size={18}/> VERCEL</div>,
  <div key="5" className="flex items-center gap-4 text-white/40 font-mono tracking-widest"><Monitor size={18}/> SALESFORCE</div>,
];

const menuItems = [
  { text: 'Sequence Manager', link: '#' },
  { text: 'Node Architecture', link: '#' },
  { text: 'Flow Matrix', link: '#' },
  { text: 'Sync Engine', link: '#' },
];

export const Dashboard = ({ onProjectClick }: { onProjectClick: (id: number) => void }) => {
  const { t } = useTranslation();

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
        <button className="bg-primary hover:bg-primary-container text-white font-bold px-10 py-5 rounded-full shadow-[0_10px_40px_rgba(90,90,64,0.3)] hover:translate-y-[-2px] transition-all flex items-center gap-3 text-xs uppercase tracking-[0.2em] group cursor-target pointer-events-auto z-50 relative">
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
            value="12,482" 
            subtitle="+14% this week" 
            icon={TrendingUp}
            trend="+14%"
            className="bg-transparent border-0 shadow-none h-full"
          />
        </BorderGlow>
        <BorderGlow className="h-full">
          <MetricCard 
            title={t('dashboard.active')} 
            value="24" 
            subtitle="All agents operational" 
            icon={Cpu}
            className="bg-transparent border-0 shadow-none h-full"
          />
        </BorderGlow>
        <BorderGlow className="h-full">
          <MetricCard 
            title={t('dashboard.flow')} 
            value="98.2%" 
            subtitle="System optimal" 
            icon={Zap}
            className="bg-transparent border-0 shadow-none h-full"
          />
        </BorderGlow>
        <BorderGlow className="h-full">
          <MetricCard 
            title={t('dashboard.partners')} 
            value="16" 
            subtitle="Direct connections" 
            icon={Layers}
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
                {projects.map((project) => (
                  <div 
                    key={project.id}
                    onClick={() => onProjectClick(project.id)}
                    className="group flex items-center justify-between px-8 py-6 border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-all cursor-target pointer-events-auto"
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner transition-transform group-hover:scale-110 ${
                        project.id === 1 ? 'bg-primary/10 border-primary/20 text-primary' :
                        project.id === 2 ? 'bg-zinc-800 border-white/10 text-white/50' :
                        'bg-zinc-800 border-white/10 text-white/50'
                      }`}>
                        <Building2 size={24} />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-white mb-1 tracking-tight group-hover:text-primary transition-colors">{project.name}</div>
                        <div className="text-xs text-white/30 flex items-center gap-3 font-semibold uppercase tracking-widest">
                          <span>{project.phase}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/20"></span>
                          <span>{project.updated}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-10">
                      <div className="text-right hidden sm:block">
                        <div className="text-sm font-bold text-white tracking-widest uppercase">{project.views} Intel</div>
                        <div className="text-[10px] text-white/20 font-bold uppercase tracking-widest mt-1">{project.clicks} Syncs</div>
                      </div>
                      <div className="opacity-20 group-hover:opacity-100 transition-all group-hover:translate-x-1">
                        <ArrowRight size={24} className="text-primary" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-8 py-5 bg-white/[0.02] border-t border-white/5 flex justify-center">
                <button className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors flex items-center gap-3 cursor-target pointer-events-auto z-10 relative">
                  Analyze Full Sequence <ArrowRight size={16} />
                </button>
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
              <div className="mt-12 p-8 rounded-3xl bg-primary/5 border border-primary/20 shadow-inner">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Sync Efficiency</span>
                  <span className="text-primary text-xs font-bold font-mono">98.4%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '98.4%' }}
                    className="h-full bg-primary shadow-[0_0_15px_rgba(90,90,64,0.5)]"
                  />
                </div>
              </div>
            </div>
          </BorderGlow>
        </div>
      </div>
    </motion.div>
  );
};
