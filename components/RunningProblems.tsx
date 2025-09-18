import { Users, DollarSign, Lock, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function RunningProblems() {
  const problems = [
    { 
      icon: <Lock className="w-8 h-8" />, 
      title: "Inaccessible Races", 
      description: "Lottery systems and insider networks block regular runners from popular events" 
    },
    { 
      icon: <DollarSign className="w-8 h-8" />, 
      title: "Overpriced Events", 
      description: "$200+ race fees, expensive gear requirements, and hidden costs drain your wallet" 
    },
    { 
      icon: <Users className="w-8 h-8" />, 
      title: "Exclusive Communities", 
      description: "Cliquish running groups and gatekeeping make newcomers feel unwelcome" 
    },
    { 
      icon: <Zap className="w-8 h-8" />, 
      title: "Lifeless Apps", 
      description: "Boring fitness trackers with no real community or competitive engagement" 
    }
  ];

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <motion.h2 
          className="text-4xl md:text-5xl text-white mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Running Has Problems
        </motion.h2>
        <motion.p 
          className="text-xl text-gray-400 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          The running world is broken. Exclusive events, overpriced races, and lifeless apps have created barriers instead of opportunities.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {problems.map((problem, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-red-400/30 transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <div className="text-red-400 mb-4">{problem.icon}</div>
            <h3 className="text-white text-xl mb-3">{problem.title}</h3>
            <p className="text-gray-400 leading-relaxed">{problem.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="text-center mt-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="inline-flex items-center bg-yellow-400/10 rounded-full px-8 py-4 border border-yellow-400/20">
          <span className="text-yellow-400 text-lg">It's time for change. Dash is the solution.</span>
        </div>
      </motion.div>
    </div>
  );
}