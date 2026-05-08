import { motion } from 'motion/react';
import './LogoLoop.css';

const LogoLoop = ({ items, speed = 20, direction = 'left', pauseOnHover = true }) => {
  const content = [...items, ...items]; // Duplicate for seamless looping

  return (
    <div className="logo-loop-container">
      <motion.div
        className="logo-loop-inner"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%']
        }}
        transition={{
          duration: speed,
          ease: 'linear',
          repeat: Infinity
        }}
        whileHover={pauseOnHover ? { animationPlayState: 'paused' } : {}}
      >
        {content.map((item, index) => (
          <div key={index} className="logo-loop-item">
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default LogoLoop;
