import { motion } from 'motion/react';
import BorderGlow from './react-bits/BorderGlow';

export const Checkout = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 md:p-10 max-w-xl mx-auto flex flex-col gap-8"
    >
        <h2 className="text-4xl font-serif italic font-black text-white/90">Checkout</h2>
        <BorderGlow className="p-8 bg-zinc-900/50">
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm text-white/50">Nome no Cartão</label>
                    <input type="text" className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm text-white/50">Número do Cartão</label>
                    <input type="text" className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="0000 0000 0000 0000" />
                </div>
                <button className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary/90 transition-all">
                    Assinar QCRM
                </button>
            </div>
        </BorderGlow>
    </motion.div>
  );
};
