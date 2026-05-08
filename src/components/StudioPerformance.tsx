import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Award, 
  Handshake, 
  Download,
  CheckCircle2,
  Phone,
  Mail,
  Minus,
  DollarSign
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';
import BorderGlow from './react-bits/BorderGlow';

const data = [
  { name: 'Jan', value: 1.2 },
  { name: 'Feb', value: 1.5 },
  { name: 'Mar', value: 1.4 },
  { name: 'Apr', value: 2.1 },
  { name: 'May', value: 1.8 },
  { name: 'Jun', value: 2.4 },
];

const activity = [
  { 
    id: 1, 
    type: 'sign', 
    title: 'Contract signed by Apex Corp', 
    info: '2 hours ago • $120k', 
    icon: CheckCircle2, 
    color: '#34d399' // emerald-400
  },
  { 
    id: 2, 
    type: 'call', 
    title: 'Discovery call with Lumina Inc', 
    info: '4 hours ago • Intro', 
    icon: Phone, 
    color: '#fbbf24' // amber-400
  },
  { 
    id: 3, 
    type: 'mail', 
    title: 'Proposal sent to Nexus Dynamics', 
    info: 'Yesterday • $85k', 
    icon: Mail, 
    color: '#818cf8' // indigo-400
  },
];

export const StudioPerformance = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto px-6 py-12 pb-32 space-y-12"
    >
      <header className="flex flex-wrap gap-4 justify-between items-end">
        <div>
          <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2 font-mono">Performance Matrix</p>
          <h2 className="text-4xl font-medium text-white tracking-tighter font-serif italic">Studio Intelligence</h2>
        </div>
        <button className="bg-white/5 text-white/70 font-bold text-xs px-6 py-3 rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center gap-2 uppercase tracking-widest">
          <Download size={18} />
          Export Report
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <BorderGlow className="h-full">
          <div className="p-8 flex flex-col justify-between h-full bg-zinc-950/20 backdrop-blur-sm">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <DollarSign size={24} />
              </div>
              <span className="text-primary bg-primary/20 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 uppercase tracking-widest">
                <TrendingUp size={14} /> 12%
              </span>
            </div>
            <div>
              <p className="text-white/40 font-bold text-[10px] mb-1 uppercase tracking-widest">Active Pipeline</p>
              <p className="text-5xl font-black text-white tracking-tighter">$2.4M</p>
            </div>
          </div>
        </BorderGlow>

        <BorderGlow className="h-full">
          <div className="p-8 flex flex-col justify-between h-full bg-zinc-950/20 backdrop-blur-sm">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/50 border border-white/10">
                <Award size={24} />
              </div>
              <span className="text-primary bg-primary/20 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 uppercase tracking-widest">
                <TrendingUp size={14} /> 4.2%
              </span>
            </div>
            <div>
              <p className="text-white/40 font-bold text-[10px] mb-1 uppercase tracking-widest">Win Rate</p>
              <p className="text-5xl font-black text-white tracking-tighter">68%</p>
            </div>
          </div>
        </BorderGlow>

        <BorderGlow className="h-full">
          <div className="p-8 flex flex-col justify-between h-full bg-zinc-950/20 backdrop-blur-sm">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/50 border border-white/10">
                <Handshake size={24} />
              </div>
              <span className="text-white/30 bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 uppercase tracking-widest">
                <Minus size={14} /> 0%
              </span>
            </div>
            <div>
              <p className="text-white/40 font-bold text-[10px] mb-1 uppercase tracking-widest">Active Deals</p>
              <p className="text-5xl font-black text-white tracking-tighter">42</p>
            </div>
          </div>
        </BorderGlow>

        <BorderGlow className="md:col-span-2">
          <div className="p-8 min-h-[400px] flex flex-col h-full bg-zinc-950/20 backdrop-blur-sm">
            <div className="flex flex-wrap gap-4 justify-between items-center mb-8 border-b border-white/10 pb-4">
              <h3 className="text-xl font-bold text-white tracking-tight font-serif italic">Revenue Forecast</h3>
              <div className="flex gap-2">
                {['1M', '3M', '1Y'].map(opt => (
                  <button 
                    key={opt}
                    className={`text-[10px] font-bold px-4 py-2 rounded-lg transition-all uppercase tracking-widest ${
                      opt === '3M' ? 'bg-primary text-white shadow-xl' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-grow">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5A5A40" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#5A5A40" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontWeight: 600 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontWeight: 600 }}
                    tickFormatter={(val) => `$${val}M`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(9, 9, 11, 0.95)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#5A5A40', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#5A5A40" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorVal)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </BorderGlow>

        <BorderGlow>
          <div className="p-8 flex flex-col h-full bg-zinc-950/20 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4 font-serif italic">Timeline</h3>
            <div className="space-y-6 flex-grow">
              {activity.map((item) => (
                <div key={item.id}>
                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1 border border-white/10 shadow-inner"
                      style={{ backgroundColor: `${item.color}20`, color: item.color }}
                    >
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 group-hover:text-primary transition-colors">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-white/30 mt-1 font-bold uppercase tracking-widest">{item.info}</p>
                    </div>
                  </div>
                  {item.id !== 3 && <div className="w-full h-px bg-white/5 ml-14 mt-6"></div>}
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-primary font-bold text-xs border border-white/10 uppercase tracking-widest">
              View History
            </button>
          </div>
        </BorderGlow>
      </div>
    </motion.div>
  );
};
