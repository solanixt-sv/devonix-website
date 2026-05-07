import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import Card3D from './ui/card-3d';
import SpotlightCard from './ui/SpotlightCard';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-zinc-950 dark:text-white mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-zinc-700 dark:text-zinc-400 max-w-2xl mx-auto"
          >
            We leverage cutting-edge technology to provide solutions that matter.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card3D className="h-full">
                <div className="group p-8 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 rounded-3xl hover:border-blue-500/30 dark:hover:border-white/10 hover:bg-white dark:hover:bg-zinc-900 transition-all duration-300 h-full shadow-sm dark:shadow-none">
                  <div className={`w-12 h-12 ${service.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className={`w-6 h-6 ${service.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{service.title}</h3>
                  <p className="text-zinc-700 dark:text-zinc-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
