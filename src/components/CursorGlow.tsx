import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CursorGlow() {
  const [visible, setVisible] = useState(false);

  // Motion values for raw cursor coordinate tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring physics configs for fluid drag trail
  const springConfig = { damping: 40, stiffness: 350, mass: 0.5 };
  const glowX = useSpring(cursorX, springConfig);
  const glowY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if the current browser supports hovering cursors (hides on touch screens)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 24); // Center of the 48px circle
      cursorY.set(e.clientY - 24);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      style={{
        left: glowX,
        top: glowY,
      }}
      className="fixed w-12 h-12 rounded-full border border-brand-gold/30 pointer-events-none z-[9999] bg-brand-gold/5 blur-[2px] hidden md:block"
    />
  );
}
