import { motion } from 'motion/react';

const stats = [
  { label: "Hours Saved / Week", value: "30+", gradient: "from-blue-500 to-cyan-400" },
  { label: "Successful Launches", value: "50+", gradient: "from-indigo-500 to-blue-400" },
  { label: "Client Satisfaction", value: "100%", gradient: "from-blue-600 to-indigo-400" },
  { label: "AI Implementations", value: "200+", gradient: "from-cyan-500 to-blue-500" },
];

export default function Stats() {
  return (
    <section className="py-14 bg-white dark:bg-[#030303] border-y border-zinc-100 dark:border-white/5 transition-colors duration-500 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/5 to-blue-600/0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group text-center p-8 bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-white/5 rounded-2xl hover:border-blue-500/30 dark:hover:border-blue-500/20 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 cursor-default"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                className={`text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 inline-block`}
              >
                {stat.value}
              </motion.div>
              <div className="text-zinc-600 dark:text-zinc-500 text-xs font-semibold uppercase tracking-widest leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
