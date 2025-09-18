import { motion } from 'motion/react';

export function SectionTransition() {
  return (
    <div className="relative py-8 overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative z-10 text-center">
        <div className="inline-block w-16 h-0.5 bg-yellow-400 rounded-full"></div>
      </div>
    </div>
  );
}