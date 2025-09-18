import { motion } from 'framer-motion';

interface LogoVariationProps {
  title: string;
  children: React.ReactNode;
  description: string;
}

export function LogoVariation({ title, children, description }: LogoVariationProps) {
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 flex flex-col items-center space-y-4 border border-yellow-400/20 hover:border-yellow-400/40 transition-all"
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <div className="w-48 h-48 flex items-center justify-center bg-gray-800/50 rounded-lg p-4">
        {children}
      </div>
      <div className="text-center">
        <h3 className="text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
      </div>
    </motion.div>
  );
}