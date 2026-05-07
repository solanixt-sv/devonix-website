import { motion } from 'motion/react';
import { Phone, Target, Zap, TrendingUp } from 'lucide-react';

const steps = [
  {
    id: '01',
    title: 'Consultation',
    description: 'We learn about your business, goals, and pain points in a free discovery call.',
    icon: Phone,
    gradient: 'from-blue-600 to-cyan-500',
    glow: 'bg-blue-500/20',
  },
  {
    id: '02',
    title: 'Strategy',
    description: 'We design a tailored roadmap with clear milestones, timelines, and expected ROI.',
    icon: Target,
    gradient: 'from-indigo-600 to-blue-500',
    glow: 'bg-indigo-500/20',
  },
  {
    id: '03',
    title: 'Implementation',
    description: 'Our team builds, tests, and deploys your solution with rapid iteration cycles.',
    icon: Zap,
    gradient: 'from-blue-500 to-sky-400',
    glow: 'bg-blue-400/20',
  },
  {
    id: '04',
    title: 'Scaling',
    description: 'We optimize, automate, and scale — ensuring long-term growth and efficiency.',
    icon: TrendingUp,
    gradient: 'from-cyan-600 to-blue-500',
    glow: 'bg-cyan-500/20',
  }
];

export default function Process() {
  return (
    <section id="process" className="py-28 bg-white dark:bg-[#030303] relative overflow-hidden transition-colors duration-500">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-500 font-bold tracking-widest text-xs uppercase mb-6"
          >
            Our Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-zinc-950 dark:text-white mb-6"
          >
            How We{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Get It Done
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto"
          >
            A proven four-step process that takes you from idea to impact.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="absolute top-[52px] left-[12.5%] right-[12.5%] h-px hidden lg:block overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="w-full h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 origin-left opacity-30"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative text-center group"
              >
                {/* Icon ring */}
                <div className="relative mb-10 inline-block">
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${step.gradient} p-px`}>
                    <div className="w-full h-full rounded-full bg-white dark:bg-[#030303] flex items-center justify-center group-hover:bg-zinc-50 dark:group-hover:bg-zinc-900 transition-colors duration-300">
                      <step.icon className="w-9 h-9 text-zinc-700 dark:text-white" />
                    </div>
                  </div>

                  {/* Step badge */}
                  <div className={`absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center text-[10px] font-bold text-white border-4 border-white dark:border-[#030303] z-20 shadow-lg`}>
                    {step.id}
                  </div>

                  {/* Glow effect */}
                  <div className={`absolute inset-0 ${step.glow} blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                </div>

                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{step.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-500 text-sm leading-relaxed px-4">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
