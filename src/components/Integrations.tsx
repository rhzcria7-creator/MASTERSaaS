import { motion } from 'motion/react';
import { 
  Plus, 
  Filter, 
  Terminal, 
  ArrowRight,
  ExternalLink,
  Code,
  Zap,
  Globe,
  Database,
  Slack,
  Github
} from 'lucide-react';
import BorderGlow from './react-bits/BorderGlow';
import GlassIcons from './react-bits/GlassIcons';

const integrations = [
  {
    id: 1,
    name: 'Salesforce',
    type: 'CRM & Pipeline Sync',
    desc: 'Bidirectional sync for Opportunities, Contacts, and Accounts. Custom field mapping enabled for enterprise architecture flows.',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8UN5TGXO164Mi22i3s9hqiK5Uzd_Rqr3Fk2I3f4jU7zooYryUSj8kCKS6H3A-9v1exvyTBJpQgJhSrDXUO6RxBh3GUmc9EZLNTiAKHWWSW0-lbNho-41Rf4g3CYpyd9MBapjjborhbDplN7cwNYwF4Xt8AIe_iLhp1G8xEydQjjYOafAipK3jYO3htP7wkJ3l9TUb6TVYAR0rQTooiFkDhK7JZfkYzlsfHp_vqXrzqks22Vc5HZqRm7ENWBMZP6_JtIG1KY2By5Gx',
    active: true,
    tags: ['REST API', 'Sync: Live']
  },
  {
    id: 2,
    name: 'Slack',
    type: 'Team Notifications',
    desc: 'Automated alerts for lead status changes, flow completion, and AI chat summaries routed to specific channels.',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXkx1_vRUw_IlCKDaHHr5uNibP4b3_3sCuRzcH9u_wQU2bAtjAc3Wjy3DL3q-1h_Wn8kMWJRp51V1BkEF0Y1Hc3kvSURS-qMes8-MWDRvIEb7eDGttS5_qtJMzTw-_bR2Os2QJKLAl1x0gC7HBG8ADlKWsyMDLf9ccPADxvS2msVeUPRUIOWRYxuyHNE13zVnR0NO0L-9sM0PbmnN_AoOSF_w6NH3CRTH_RAh4SfMEWmBiHHZ45Rk6zGrJMMcO8UALzTvEXUwq9wDt',
    active: true,
    tags: ['Webhooks', '3 Channels']
  },
  {
    id: 3,
    name: 'GitHub',
    type: 'Version Control',
    desc: 'Link flow configurations to repositories. Track changes, rollback versions, and require PR approvals for architectural updates.',
    icon: Code,
    active: false,
    tags: ['OAuth2']
  },
];

const ecosystemItems = [
  { icon: <Globe size={24} />, label: 'Web', color: 'blue' },
  { icon: <Database size={24} />, label: 'DB', color: 'purple' },
  { icon: <Slack size={24} />, label: 'Slack', color: 'red' },
  { icon: <Github size={24} />, label: 'Git', color: 'indigo' },
];

export const Integrations = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto px-6 py-16 pb-44 space-y-16"
    >
      <section className="flex flex-col gap-10">
        <div>
          <h2 className="text-5xl italic font-serif font-medium text-white tracking-tighter mb-4">Plugin Matrix</h2>
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.3em]">Architectural Connectors</p>
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-sm italic font-serif text-white/50">Featured Ecosystem</p>
          <GlassIcons items={ecosystemItems} />
        </div>

        <div className="bg-white/5 rounded-full flex items-center px-8 py-5 gap-5 shadow-inner border border-white/10">
          <Terminal size={20} className="text-white/30" />
          <input 
            className="flex-grow bg-transparent border-none focus:ring-0 font-mono text-sm text-white placeholder:text-white/20 outline-none"
            placeholder='grep -i "ecosystem"'
          />
          <button className="bg-white/5 hover:bg-white/10 p-3 rounded-full transition-colors text-primary border border-white/10">
            <Filter size={18} />
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {integrations.map((app) => (
          <BorderGlow key={app.id} className={!app.active ? 'opacity-70' : ''}>
            <article className="p-10 flex flex-col gap-8 h-full bg-zinc-950/20 backdrop-blur-sm">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-[28px] bg-zinc-900 shadow-xl border border-white/10 flex items-center justify-center p-4 group-hover:rotate-6 transition-transform">
                    {app.logo ? (
                      <img src={app.logo} alt={app.name} className="w-full h-full object-contain" />
                    ) : (
                      <app.icon size={40} className="text-primary" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-3xl italic font-serif font-medium text-white tracking-tight">{app.name}</h3>
                    <p className="text-[10px] font-bold text-primary uppercase tracking-widest mt-1 opacity-60">{app.type}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 pt-2">
                  <div className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-none shadow-inner ${
                      app.active ? 'bg-primary' : 'bg-white/10'
                  }`}>
                    <span className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-300 ease-in-out ${
                        app.active ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </div>
                </div>
              </div>

              <p className="text-xl italic font-serif leading-relaxed text-white/80">
                {app.desc}
              </p>

              <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/5">
                <div className="flex gap-3">
                  {app.tags.map(tag => (
                    <span key={tag} className="bg-white/5 text-primary font-bold text-[9px] px-3.5 py-1.5 rounded-full uppercase tracking-widest border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <button 
                  className={`font-bold text-[10px] uppercase tracking-widest flex items-center gap-3 hover:translate-x-2 transition-transform ${
                    app.active ? 'text-primary' : 'text-white/40'
                  }`}
                >
                  {app.active ? 'Configure' : 'Connect'} 
                  <ArrowRight size={18} />
                </button>
              </div>
            </article>
          </BorderGlow>
        ))}
      </section>
    </motion.div>
  );
};
