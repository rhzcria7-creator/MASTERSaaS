import { motion } from 'motion/react';
import { 
  Bolt, 
  Split, 
  MailWarning, 
  Plus, 
  MoreHorizontal,
  Paperclip,
  CheckCircle2,
  Rocket,
  Terminal,
  Zap,
  Workflow,
  Sparkles
} from 'lucide-react';
import BorderGlow from './react-bits/BorderGlow';

const nodes = [
  {
    type: 'Trigger',
    icon: Zap,
    color: 'text-orange-500',
    title: 'New Lead Added',
    desc: 'Triggered when a new premium lead enters the pipeline.',
    tags: ['Tag: High Value', 'Source: Website'],
    connected: true
  },
  {
    type: 'Condition',
    icon: Split,
    color: 'text-primary',
    bg: 'bg-primary/5',
    border: 'border-primary/20',
    title: 'Check Budget Filter',
    status: 'Active',
    content: 'If Lead Budget is Greater Than $500k',
    connected: true
  },
  {
    type: 'Action',
    icon: MailWarning,
    color: 'text-secondary',
    title: 'Send Welcome Packet',
    attachment: 'Luxury_Portfolio.pdf',
    action: 'Edit Template',
    connected: false
  }
];

export const AutomationFlow = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-6 py-16 pb-44"
    >
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
        <div>
          <h2 className="text-5xl italic font-serif font-medium text-white tracking-tighter mb-3">Workflow Sequencer</h2>
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.3em]">Lifecycle Automation Matrix</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-8 py-3.5 rounded-full bg-white/5 text-white/70 hover:text-white font-bold text-xs uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">
            Simulate Flow
          </button>
          <button className="px-8 py-3.5 rounded-full bg-primary text-white font-bold text-xs uppercase tracking-widest shadow-xl hover:translate-y-[-2px] transition-all flex items-center gap-3">
            <Rocket size={18} />
            Deploy
          </button>
        </div>
      </header>

      <div className="flex flex-col items-center">
        {nodes.map((node, idx) => (
          <div key={idx} className="w-full flex flex-col items-center">
            <BorderGlow className="w-full max-w-2xl">
              <div className={`p-10 flex flex-col h-full ${node.bg || 'bg-zinc-950/20'} ${node.border ? `border ${node.border}` : ''} backdrop-blur-sm rounded-[24px]`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center ${node.color} bg-white/5 border border-white/10 shadow-inner`}>
                      <node.icon size={32} />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] block mb-1">{node.type}</span>
                      <h3 className="text-3xl italic font-serif font-medium text-white tracking-tight">{node.title}</h3>
                      {node.desc && <p className="text-sm text-white/50 mt-2 max-w-sm">{node.desc}</p>}
                    </div>
                  </div>
                  {node.status ? (
                    <div className="flex items-center gap-2 text-primary bg-primary/10 px-5 py-2.5 rounded-full border border-primary/20 font-bold text-[10px] uppercase tracking-widest">
                      <CheckCircle2 size={16} />
                      {node.status}
                    </div>
                  ) : (
                    <button className="p-3 rounded-2xl hover:bg-white/5 transition-all text-white/30 hover:text-white">
                      <MoreHorizontal size={24} />
                    </button>
                  )}
                </div>

                {node.tags && (
                  <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap items-center gap-4">
                    {node.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold text-primary bg-white/5 px-5 py-2.5 rounded-2xl border border-white/10 tracking-widest uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {node.content && (
                  <div className="mt-8 bg-black/40 rounded-[24px] p-8 border border-white/5 shadow-inner">
                    <p className="text-lg italic font-serif leading-relaxed text-white/70">
                      {node.content.split('Greater Than')[0]}
                      <strong className="text-primary not-italic font-sans font-bold underline decoration-primary/50 decoration-2 underline-offset-8">Greater Than $500k</strong>
                    </p>
                  </div>
                )}

                {node.attachment && (
                  <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center">
                    <div className="flex items-center gap-4 text-primary bg-primary/10 px-5 py-3 rounded-2xl border border-primary/20">
                      <Paperclip size={18} />
                      <span className="text-xs font-bold uppercase tracking-widest">{node.attachment}</span>
                    </div>
                    <button className="text-xs font-bold text-white/50 hover:text-primary transition-colors uppercase tracking-widest">
                      {node.action}
                    </button>
                  </div>
                )}
              </div>
            </BorderGlow>

            {node.connected && (
              <div className="w-0.5 h-16 bg-white/10 my-4 rounded-full relative">
                <div className="absolute inset-0 bg-primary blur-md opacity-20"></div>
                <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_15px_rgba(0,88,188,0.6)]"></div>
              </div>
            )}
          </div>
        ))}

        <div className="w-px h-16 bg-white/5 my-4 rounded-full"></div>

        <button className="w-full max-w-2xl border-2 border-dashed border-white/10 hover:border-primary/50 text-white/30 hover:text-primary rounded-[40px] p-12 flex flex-col items-center justify-center gap-6 transition-all group bg-white/[0.02] backdrop-blur-sm">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all border border-white/10 group-hover:border-transparent">
            <Plus size={32} />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.3em]">Architect Next Step</span>
        </button>
      </div>
    </motion.div>
  );
};
