import { motion } from 'motion/react';
import SpotlightCard from './ui/SpotlightCard';
import { Target, Zap, ShieldCheck, Users } from 'lucide-react';

const USPs = [
  {
    title: "AI-First Strategy",
    description: "We don't just add AI; we build around it to create truly intelligent, self-evolving systems for your agency.",
    icon: Zap,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "group-hover:border-blue-500/30"
  },
  {
    title: "Scalable Architecture",
    description: "Our solutions are built to handle growth. Whether you have 5 or 500 clients, Devonix scales with you.",
    icon: Target,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
    border: "group-hover:border-indigo-500/30"
  },
  {
    title: "Security & Privacy",
    description: "Enterprise-grade security protocols ensure your client data and proprietary AI models remain private and safe.",
    icon: ShieldCheck,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "group-hover:border-blue-500/30"
  },
  {
    title: "Dedicated Partnership",
    description: "We act as your technical co-founders, providing ongoing support and strategic advice long after launch.",
    icon: Users,
    color: "text-sky-400",
    bg: "bg-sky-400/10",
    border: "group-hover:border-sky-500/30"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden transition-colors duration-500">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-blue-600/5 blur-[160px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Left — Text */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-bold tracking-widest text-blue-500 uppercase mb-4 block">
                Why Us
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-zinc-950 dark:text-white mb-6 leading-tight">
                Why Top Agencies <br />
                <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  Trust Devonix
                </span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-10 leading-relaxed">
                In a rapidly evolving landscape, you need more than just a developer. You need a partner who understands the intersection of AI, performance, and agency workflows.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl hover:border-blue-500/40 transition-colors duration-300">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent mb-1">99.9%</div>
                  <div className="text-zinc-500 text-sm">System Uptime</div>
                </div>
                <div className="p-6 bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl hover:border-blue-500/40 transition-colors duration-300">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent mb-1">2.4x</div>
                  <div className="text-zinc-500 text-sm">Avg. Efficiency Gain</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — USP Cards */}
          <div className="lg:w-1/2 grid grid-cols-1 gap-4">
            {USPs.map((usp, index) => (
              <motion.div
                key={usp.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <SpotlightCard className={`group flex gap-5 p-6 transition-all duration-300 ${usp.border}`}>
                  <div className={`shrink-0 w-12 h-12 ${usp.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <usp.icon className={`w-6 h-6 ${usp.color}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-1">{usp.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-500 text-sm leading-relaxed">{usp.description}</p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
