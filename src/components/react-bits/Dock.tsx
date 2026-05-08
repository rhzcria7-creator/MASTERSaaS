import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import './Dock.css';

const DockItem = ({ children, mouseX }) => {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className="dock-item"
    >
      {children}
    </motion.div>
  );
};

const Dock = ({ items }) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="dock-container">
      <motion.div
        onMouseMove={e => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="dock-inner"
      >
        {items.map((item, index) => (
          <DockItem key={index} mouseX={mouseX}>
            {item}
          </DockItem>
        ))}
      </motion.div>
    </div>
  );
};

export default Dock;
