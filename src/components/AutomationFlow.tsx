import { motion } from 'motion/react';

export const AutomationFlow = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col p-6"
    >
      <h2 className="text-3xl font-serif italic font-black text-white/90 mb-6">Automações (N8N)</h2>
      <iframe 
        src="https://n8n.io/" /* Replace with user's N8N instance URL */
        className="flex-1 w-full border border-white/10 rounded-2xl bg-zinc-900"
        title="N8N Automation"
      />
    </motion.div>
  );
};
