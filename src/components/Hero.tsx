import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-blue-600/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-900/20 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Scale your agency with AI</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
        >
          Next-Gen Solutions for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-600 to-indigo-500">
            Modern Agencies.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg text-zinc-400 mb-10 leading-relaxed"
        >
          We build AI agents, custom software, and automation workflows that save you thousands of hours and multiply your revenue.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="https://calendly.com/" 
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold flex items-center gap-2 transition-all hover:scale-105"
          >
            Book a Call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#services" 
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-bold transition-all"
          >
            View Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 relative p-0.5 rounded-3xl overflow-hidden bg-gradient-to-b from-white/20 to-transparent"
        >
          <div className="bg-zinc-950 rounded-[22px] overflow-hidden">
             <div className="aspect-[16/9] bg-zinc-900 flex items-center justify-center text-zinc-700">
                <div className="grid grid-cols-3 gap-8 opacity-20">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="w-32 h-32 border border-zinc-700/50 rounded-2xl flex items-center justify-center">
                            <div className="w-12 h-12 bg-zinc-800 rounded-lg animate-pulse" />
                        </div>
                    ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/5 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 shadow-2xl">
                        <p className="text-white font-medium">Dashboard Preview</p>
                    </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
