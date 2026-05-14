import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  DollarSign, 
  Clock, 
  BarChart3, 
  Mail, 
  Phone,
  Layout,
  Trash
} from 'lucide-react';
import { MetricCard } from './BaseLayout';
import BorderGlow from './react-bits/BorderGlow';
import FluidGlass from './react-bits/FluidGlass';
import { Canvas } from '@react-three/fiber';
import { getDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { deleteLead, Lead } from '../services/leadService';

const timeline = [
  { title: 'Proposal sent', info: '2 hours ago • by David Miller', active: true },
  { title: 'Discovery call', info: '1 day ago • 45 mins', active: false },
  { title: 'Requirements gathered', info: '3 days ago • via Email', active: false },
  { title: 'Lead created', info: '1 week ago • Auto-import', active: false },
];

export const LeadDetail = ({ leadId, onBack }: { leadId: string | null, onBack: () => void }) => {
  const [lead, setLead] = useState<Lead | null>(null);
  
  useEffect(() => {
    if (leadId) {
      getDoc(doc(db, 'leads', leadId)).then(snapshot => {
        if (snapshot.exists()) {
          setLead({ id: snapshot.id, ...snapshot.data() } as Lead);
        }
      });
    }
  }, [leadId]);

  const handleDelete = async () => {
    if (leadId) {
        await deleteLead(leadId);
        onBack();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-5xl mx-auto px-6 py-10 pb-32 space-y-8"
    >
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BorderGlow className="h-full">
          <MetricCard 
            title="Deal Value" 
            value="$2.5M - $3.2M" 
            subtitle="Est. Annual Revenue" 
            icon={DollarSign}
            className="bg-transparent border-0 h-full"
          />
        </BorderGlow>
        
        <BorderGlow className="h-full">
          <div className="p-6 flex flex-col justify-between h-[160px] bg-transparent">
            <div className="flex items-center gap-3 text-white/40">
              <Clock size={20} />
              <span className="text-sm font-medium uppercase tracking-wider">Status</span>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-3 py-1.5 rounded-full mb-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-sm font-bold">In Progress</span>
              </div>
              <div className="text-xs text-white/50 italic font-serif">Updated 2h ago</div>
            </div>
          </div>
        </BorderGlow>

        <BorderGlow className="h-full">
          <div className="p-6 flex flex-col justify-between h-[160px] bg-transparent relative overflow-hidden">
            <div className="z-10 relative">
              <div className="flex items-center gap-3 text-white/40">
                <BarChart3 size={20} />
                <span className="text-sm font-medium uppercase tracking-wider">Probability</span>
              </div>
              <div className="flex items-end gap-2 mt-4">
                <div className="text-4xl font-bold text-white leading-none tracking-tighter">75%</div>
                <div className="text-xs font-bold text-primary mb-1 uppercase tracking-widest">High</div>
              </div>
            </div>
            
            <div className="absolute right-[-20px] top-[-20px] w-32 h-32 opacity-80">
              <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
                <FluidGlass 
                  color="#5A5A40"
                  thickness={1.5}
                  roughness={0.2}
                  rotationSpeed={0.5}
                  envIntensity={2}
                />
              </Canvas>
            </div>

            <div className="w-full bg-white/10 rounded-full h-1 overflow-hidden mt-auto">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '75%' }}
                className="bg-primary h-full rounded-full"
              />
            </div>
          </div>
        </BorderGlow>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <BorderGlow>
            <section className="p-8 h-full">
              <div className="mb-6 flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-3 tracking-tight font-serif italic">{lead?.name || 'Tech Campus Redesign'}</h2>
                    <p className="text-white/60 leading-relaxed max-w-2xl font-serif">
                      {lead?.phase || 'A comprehensive architectural and technological overhaul of Acme Corp\'s primary headquarters, focusing on sustainable materials and smart building integrations.'}
                    </p>
                  </div>
                  <button onClick={handleDelete} className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors border border-red-500/20">
                     <Trash size={20} />
                  </button>
              </div>
              
              <hr className="border-white/10 my-8" />
              
              <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150" 
                  alt="Sarah Chen" 
                  className="w-20 h-20 rounded-2xl object-cover shadow-2xl ring-2 ring-white/10"
                />
                <div className="flex-1">
                  <div className="text-2xl font-bold text-white tracking-tight">Sarah Chen</div>
                  <div className="text-primary font-medium mb-5 font-serif italic uppercase text-xs tracking-widest">Chief Technology Officer</div>
                  <div className="flex flex-wrap gap-6">
                    <a href="#" className="flex items-center gap-2 text-sm text-white/70 hover:text-primary transition-colors">
                      <Mail size={16} className="text-white/40" />
                      sarah.chen@acmecorp.com
                    </a>
                    <a href="#" className="flex items-center gap-2 text-sm text-white/70 hover:text-primary transition-colors">
                      <Phone size={16} className="text-white/40" />
                      +1 (555) 019-8234
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </BorderGlow>

          <BorderGlow>
            <section className="p-8 h-full">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <Layout size={22} className="text-primary" />
                Intelligence Specs
              </h3>
              <div className="bg-white/5 rounded-2xl p-8 font-mono text-xs leading-[1.8] text-white/70 border border-white/5 shadow-inner">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                  <div>
                    <span className="text-white/30 block mb-1 uppercase tracking-widest text-[9px] font-bold">Timeline</span>
                    <span className="font-semibold text-white">12 months (Phased)</span>
                  </div>
                  <div>
                    <span className="text-white/30 block mb-1 uppercase tracking-widest text-[9px] font-bold">Lead Agent</span>
                    <span className="font-semibold text-white">David Miller, AIA</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-white/30 block mb-1 uppercase tracking-widest text-[9px] font-bold">Priority Tech Stack</span>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {['React', 'Node.js', 'AWS', 'IoT Sensors'].map(tag => (
                        <span key={tag} className="bg-zinc-900 border border-white/10 px-4 py-2 rounded-lg text-primary font-bold shadow-2xl">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </BorderGlow>
        </div>

        <aside className="lg:col-span-1">
          <BorderGlow className="h-full">
            <section className="p-8 h-full bg-zinc-950/20 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-white tracking-tight font-serif italic">Timeline</h3>
                <button className="text-primary hover:opacity-80 text-xs font-bold transition-opacity uppercase tracking-widest">View All</button>
              </div>
              <div className="relative pl-6 space-y-10">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-white/10"></div>
                {timeline.map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className={`absolute -left-6 top-1 w-2.5 h-2.5 rounded-full z-10 border border-black ${
                      item.active ? 'bg-primary shadow-[0_0_10px_rgba(0,88,188,0.5)]' : 'bg-white/10'
                    }`}></div>
                    <div className={`text-sm font-semibold mb-1 ${item.active ? 'text-white' : 'text-white/40'}`}>{item.title}</div>
                    <div className="text-[11px] text-white/30 font-medium tracking-wide uppercase">{item.info}</div>
                  </div>
                ))}
              </div>

            </section>
          </BorderGlow>
        </aside>
      </div>

      <div className="fixed bottom-0 left-0 w-full z-50 p-6 flex justify-center pointer-events-none">
        <div className="max-w-5xl w-full flex flex-col sm:flex-row justify-end items-center gap-4 pointer-events-auto bg-zinc-950/80 backdrop-blur-3xl border-t border-white/10 p-5 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          <button className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest text-white hover:text-primary bg-white/5 border border-white/10 transition-all">
            Contact
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest text-white hover:text-primary bg-white/5 border border-white/10 transition-all">
            Log Activity
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest text-white bg-primary hover:primary-container transition-all shadow-[0_8px_30px_rgba(0,88,188,0.4)]">
            Generate Intel Report
          </button>
        </div>
      </div>
    </motion.div>
  );
};
