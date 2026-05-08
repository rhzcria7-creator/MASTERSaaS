import { 
  Users, 
  LayoutDashboard, 
  Terminal, 
  Share2, 
  MoreHorizontal, 
  Search, 
  Settings,
  ArrowLeft, 
  Edit, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  Mail,
  Phone,
  Paperclip,
  CheckCircle2,
  Lock,
  EyeOff,
  Eye,
  Compass,
  Bolt,
  GitBranch,
  Rocket
} from 'lucide-react';
import Dock from './react-bits/Dock';
import GlassIcons from './react-bits/GlassIcons';
import { useTranslation } from '../contexts/TranslationContext';

import MetallicPaint from './react-bits/MetallicPaint';

/**
 * Common Layout Components
 */

export const TopAppBar = ({ title, avatarUrl, onBack, onEdit }: { 
  title: string; 
  avatarUrl?: string;
  onBack?: () => void;
  onEdit?: () => void;
}) => (
  <header className="sticky top-0 w-full z-50 bg-zinc-950/50 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex justify-between items-center">
    <div className="flex items-center gap-4">
      {onBack && (
        <button onClick={onBack} className="p-2 rounded-full hover:bg-white/5 transition-colors text-white/50 hover:text-white">
          <ArrowLeft size={20} />
        </button>
      )}
      <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 hidden sm:block shadow-lg">
        <MetallicPaint
          color1="#ffffff"
          color2="#121214"
          metalness={0.9}
          roughness={0.2}
          speed={1}
        />
      </div>
      <h1 className="text-xl font-medium tracking-tight truncate max-w-[200px] md:max-w-md font-serif italic text-white/90 ml-2">
        {title}
      </h1>
    </div>
    <div className="flex items-center gap-4">
      {onEdit && (
        <button onClick={onEdit} className="p-2 rounded-full hover:bg-white/5 transition-colors text-white/50 hover:text-white">
          <Edit size={20} />
        </button>
      )}
      <button className="p-2 rounded-full hover:bg-white/5 transition-colors text-primary mix-blend-screen">
        <Search size={22} />
      </button>
      {avatarUrl && (
        <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 cursor-target hover:scale-105 transition-transform">
          <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
        </div>
      )}
    </div>
  </header>
);

export const BottomNavBar = ({ activeTab, onTabChange }: { 
  activeTab: string; 
  onTabChange: (tab: string) => void 
}) => {
  const { t } = useTranslation();
  
  const glassItems = [
    { id: 'dashboard', label: 'Studio', icon: <LayoutDashboard size={24} />, color: 'green' },
    { id: 'leads', label: 'Leads', icon: <Users size={24} />, color: 'blue' },
    { id: 'ai', label: 'AI Chat', icon: <Terminal size={24} />, color: 'purple' },
    { id: 'flows', label: 'Flows', icon: <Share2 size={24} />, color: 'orange' },
    { id: 'settings', label: 'Settings', icon: <Settings size={24} />, color: 'yellow' },
    { id: 'more', label: 'More', icon: <MoreHorizontal size={24} />, color: 'indigo' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-zinc-950/80 backdrop-blur-2xl flex justify-center items-center py-2 h-[72px] md:hidden shadow-[0_-1px_10px_rgba(255,255,255,0.05)]">
      <div className="flex items-center gap-0 overflow-x-auto px-2">
        {glassItems.map((item) => (
          <div 
            key={item.id} 
            className={`scale-[0.65] origin-bottom transition-all cursor-target ${activeTab === item.id ? 'opacity-100 scale-75' : 'opacity-50'}`}
          >
            <GlassIcons items={[{ ...item, onClick: () => onTabChange(item.id) }]} />
          </div>
        ))}
      </div>
    </nav>
  );
};

export const DesktopNav = ({ activeTab, onTabChange }: { 
  activeTab: string; 
  onTabChange: (tab: string) => void 
}) => {
  const { t } = useTranslation();

  const dockItems = [
    <button key="dashboard" onClick={() => onTabChange('dashboard')} className={`flex items-center justify-center bg-zinc-900 border border-white/10 w-full h-full rounded-2xl ${activeTab === 'dashboard' ? 'text-primary ring-2 ring-primary/50' : 'text-white/40 hover:text-white'}`}>
      <LayoutDashboard size={24} />
    </button>,
    <button key="leads" onClick={() => onTabChange('leads')} className={`flex items-center justify-center bg-zinc-900 border border-white/10 w-full h-full rounded-2xl ${activeTab === 'leads' ? 'text-primary ring-2 ring-primary/50' : 'text-white/40 hover:text-white'}`}>
      <Users size={24} />
    </button>,
    <button key="ai" onClick={() => onTabChange('ai')} className={`flex items-center justify-center bg-zinc-900 border border-white/10 w-full h-full rounded-2xl ${activeTab === 'ai' ? 'text-primary ring-2 ring-primary/50' : 'text-white/40 hover:text-white'}`}>
      <Terminal size={24} />
    </button>,
    <button key="flows" onClick={() => onTabChange('flows')} className={`flex items-center justify-center bg-zinc-900 border border-white/10 w-full h-full rounded-2xl ${activeTab === 'flows' ? 'text-primary ring-2 ring-primary/50' : 'text-white/40 hover:text-white'}`}>
      <Share2 size={24} />
    </button>,
    <button key="settings" onClick={() => onTabChange('settings')} className={`flex items-center justify-center bg-zinc-900 border border-white/10 w-full h-full rounded-2xl ${activeTab === 'settings' ? 'text-primary ring-2 ring-primary/50' : 'text-white/40 hover:text-white'}`}>
      <Settings size={24} />
    </button>,
    <button key="more" onClick={() => onTabChange('more')} className={`flex items-center justify-center bg-zinc-900 border border-white/10 w-full h-full rounded-2xl ${activeTab === 'more' ? 'text-primary ring-2 ring-primary/50' : 'text-white/40 hover:text-white'}`}>
      <MoreHorizontal size={24} />
    </button>
  ];

  return (
    <div className="hidden md:block fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <Dock items={dockItems} />
    </div>
  );
};

/**
 * Metric Card
 */
export const MetricCard = ({ title, value, subtitle, icon: Icon, trend, className = '' }: {
  title: string;
  value: string;
  subtitle?: string;
  icon: any;
  trend?: string;
  className?: string;
}) => (
  <div className={`p-6 flex flex-col justify-between min-h-[140px] transition-all group ${className}`}>
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-3 text-white/40 group-hover:text-primary transition-colors">
        <Icon size={20} weight="light" />
        <span className="text-sm font-medium uppercase tracking-wider">{title}</span>
      </div>
      {trend && (
        <span className="text-primary bg-primary/20 px-2 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1">
          <TrendingUp size={12} />
          {trend}
        </span>
      )}
    </div>
    <div>
      <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
      {subtitle && <div className="text-sm text-white/50 mt-1 font-serif italic">{subtitle}</div>}
    </div>
  </div>
);
