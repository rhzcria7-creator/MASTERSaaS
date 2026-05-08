import { useEffect, useRef } from 'react';
import './BorderGlow.css';

const BorderGlow = ({ children, className = '', style = {} }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const onMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const angle = (Math.atan2(y - centerY, x - centerX) * 180) / Math.PI + 90;
      
      const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
      const maxDistance = Math.sqrt(Math.pow(rect.width, 2) + Math.pow(rect.height, 2)) / 2;
      const proximity = Math.min(100, (distance / maxDistance) * 100);

      card.style.setProperty('--cursor-angle', `${angle}deg`);
      card.style.setProperty('--edge-proximity', `${100 - proximity}`);
    };

    card.addEventListener('mousemove', onMouseMove);
    return () => card.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <div ref={cardRef} className={`border-glow-card ${className}`} style={style}>
      <div className="edge-light" />
      <div className="border-glow-inner">
        {children}
      </div>
    </div>
  );
};

export default BorderGlow;
