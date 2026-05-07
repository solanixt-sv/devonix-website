import { motion } from 'motion/react';
import OrbitingSkills from './ui/orbiting-skills';
import { Mail, Globe, Cpu, Rocket } from 'lucide-react';
import Card3D from './ui/card-3d';

export default function About() {
  const values = [
    {
      icon: <Cpu className="w-6 h-6 text-blue-500" />,
      title: "Innovation First",
      description: "We leverage the latest AI and web technologies to keep you ahead of the competition."
    },
    {
      icon: <Globe className="w-6 h-6 text-blue-500" />,
      title: "Global Reach",
      description: "Our solutions are scaled for a global audience, ensuring performance and reliability."
    },
    {
      icon: <Rocket className="w-6 h-6 text-blue-500" />,
      title: "Fast Delivery",
      description: "Agile methodologies allow us to move from concept to deployment at record speeds."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-[#030303] relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-semibold tracking-widest text-blue-500 uppercase mb-4">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-zinc-950 dark:text-white mb-6 leading-tight">
              Crafting Digital Excellence for Tomorrow's Leaders
            </h3>
            <p className="text-zinc-700 dark:text-zinc-400 text-lg leading-relaxed mb-8">
              At Devonix, we don't just build websites; we create digital ecosystems that empower businesses to thrive. From custom Python automation to n8n workflows, our team combines creative design with technical mastery.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.slice(0, 2).map((value, idx) => (
                <div key={idx} className="p-6 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 transition-colors">
                  <div className="mb-4">{value.icon}</div>
                  <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{value.title}</h4>
                  <p className="text-zinc-700 dark:text-zinc-400 text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center p-12"
          >
            <Card3D className="w-full h-full flex items-center justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-purple-600/30 blur-[100px] rounded-full group-hover:scale-110 transition-transform duration-1000" />
                <OrbitingSkills />
              </div>
            </Card3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
