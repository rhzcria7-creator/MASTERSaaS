import { motion } from 'motion/react';
import './FlowingMenu.css';

const FlowingMenu = ({ items }) => {
  return (
    <nav className="flowing-menu">
      {items.map((item, index) => (
        <motion.a
          key={index}
          href={item.link}
          className="flowing-menu-item"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ x: 10, color: 'var(--wheat-500)' }}
        >
          <span className="flowing-menu-text">{item.text}</span>
          <div className="flowing-menu-line" />
        </motion.a>
      ))}
    </nav>
  );
};

export default FlowingMenu;
