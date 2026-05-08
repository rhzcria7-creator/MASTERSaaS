import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface LoaderProps {
  isLoading: boolean;
  onComplete: () => void;
}

export function Loader({ isLoading, onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return 90; 
          return prev + Math.random() * 5 + 1;
        });
      }, 150);
    } else {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(onComplete, 500); 
            return 100;
          }
          return prev + 4;
        });
      }, 20);
    }

    return () => clearInterval(interval);
  }, [isLoading, onComplete]);

  return (
    <div className="flex items-center justify-center text-white w-full h-full fixed inset-0 z-50">
      <div className="flex flex-col items-center w-full max-w-[280px]">
        <div className="text-secondary font-mono tracking-[0.3em] mb-10 text-[10px] uppercase opacity-70">
          Inicializando QCRM
        </div>
        
        <div className="flex items-center w-full gap-5">
          <div className="text-secondary/40 text-[10px] font-mono tracking-widest">00</div>
          
          <div className="flex-1 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-[#5A5A40] rounded-full shadow-[0_0_10px_rgba(90,90,64,0.8)]" 
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
            />
          </div>
          
          <div className="text-secondary/40 text-[10px] font-mono tracking-widest">100</div>
        </div>
        
        <div className="text-secondary font-mono text-xs mt-6 tracking-widest">
          {Math.round(progress).toString().padStart(2, '0')}%
        </div>
      </div>
    </div>
  );
}
