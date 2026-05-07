import { motion } from 'motion/react';
import { 
  Cpu, 
  HeartPulse, 
  BarChart3, 
  ShoppingBag, 
  Briefcase, 
  Home, 
  Scale, 
  GraduationCap, 
  Megaphone, 
  UserCheck 
} from 'lucide-react';
import Card3D from './ui/card-3d';

const industries = [
  { name: "SaaS & Tech", icon: Cpu },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Finance & Insurance", icon: BarChart3 },
  { name: "E-Commerce & Retail", icon: ShoppingBag },
  { name: "Consulting & Agencies", icon: Briefcase },
  { name: "Real Estate", icon: Home },
  { name: "Legal & Compliance", icon: Scale },
  { name: "Education & Coaching", icon: GraduationCap },
  { name: "Marketing & PR", icon: Megaphone },
  { name: "Recruitment & HR", icon: UserCheck },
];

export default function Industries() {
  return (
    <section className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-sm font-semibold tracking-widest text-cyan-500 uppercase mb-4 block">Who We Help</span>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-950 dark:text-white mb-6">
            Built for <span className="text-cyan-400">Your Industry</span>
          </h2>
          <p className="text-zinc-700 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
            We've delivered automation and AI solutions across a wide range of sectors. Whatever your industry, we speak your language.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {industries.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              <Card3D>
                <div className="bg-zinc-100 dark:bg-zinc-900 shadow-sm dark:shadow-none border border-zinc-200 dark:border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 group hover:border-cyan-500/30 transition-colors h-full">
                  <div className="w-12 h-12 rounded-xl bg-cyan-100 dark:bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-bold text-zinc-900 dark:text-white text-center whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-zinc-600 dark:text-zinc-400 text-sm font-medium"
        >
          Don't see your industry? <a href="#contact" className="text-cyan-600 dark:text-cyan-500 hover:underline">Let's talk — we've likely done it.</a>
        </motion.div>
      </div>
    </section>
  );
}
