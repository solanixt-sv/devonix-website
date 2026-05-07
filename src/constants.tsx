import { motion } from 'motion/react';
import { Terminal, Cpu, Globe, Rocket, BarChart, Smartphone, ArrowRight, CheckCircle2, Share2, Palette } from 'lucide-react';

export const Logo = () => (
  <div className="flex items-center gap-3 font-bold text-2xl tracking-tighter text-white">
    <div className="relative w-10 h-10 flex items-center justify-center rounded-xl overflow-hidden shadow-lg shadow-blue-600/20">
      {/* Background Gradient matching the uploaded logo */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#D300C5] via-[#7000FF] to-[#0090FF]" />
      
      {/* White Geometric Icon Shapes */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 relative z-10"
      >
        <path 
          d="M6 5.5L13 12L6 18.5H10.5L17.5 12L10.5 5.5H6Z" 
          fill="white" 
        />
        <path 
          d="M11 5.5L18 12L11 18.5" 
          stroke="white" 
          strokeWidth="1.5" 
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <span className="font-sans uppercase tracking-[0.05em]">DEVONIX</span>
  </div>
);

export const SERVICES = [
  {
    title: "AI & Automation",
    description: "Custom AI agents and automated workflows that save you 30+ hours a week.",
    icon: Cpu,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Web Development",
    description: "High-performance, scalable web applications built with modern tech stacks.",
    icon: Globe,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "Social Media Management",
    description: "Multi-platform strategy and automation to scale your brand presence.",
    icon: Share2,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Graphic Designing",
    description: "Stunning visual identities and assets that define your brand's digital soul.",
    icon: Palette,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "Lead Generation",
    description: "Data-driven lead generation strategies powered by AI to grow your pipeline.",
    icon: BarChart,
    color: "text-blue-600",
    bg: "bg-blue-600/10"
  },
  {
    title: "SaaS Solutions",
    description: "End-to-end SaaS development from architecture design to launch.",
    icon: Rocket,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Mobile Apps",
    description: "Native and cross-platform mobile apps that provide seamless experiences.",
    icon: Smartphone,
    color: "text-sky-500",
    bg: "bg-sky-500/10"
  },
  {
    title: "Digital Strategy",
    description: "Comprehensive technical strategy to align your tech with business goals.",
    icon: Terminal,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10"
  }
];

export const PROCESS = [
  { step: "01", title: "Discovery", desc: "We dive deep into your business needs and goals." },
  { step: "02", title: "Strategy", desc: "Drafting a technical roadmap for your success." },
  { step: "03", title: "Development", desc: "Agile building with frequent updates and feedback." },
  { step: "04", title: "Launch", desc: "Deployment and optimization for maximum impact." }
];
