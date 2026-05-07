import { motion } from 'motion/react';
import { Linkedin, Twitter, Github } from 'lucide-react';
import Card3D from './ui/card-3d';

export default function Team() {
  const team = [
    {
      name: "Mustafa Mukhtar",
      role: "CEO/COFOUNDER",
      image: "/mustafa.png",
      bio: "Designing intuitive digital experiences that drive user engagement and conversion.",
      socials: { linkedin: "https://www.linkedin.com/in/mustafa-mukhtar-solangi-a62a8938b/", twitter: "#", github: "https://github.com/solanixt-sv" }
    },
    {
      name: "Abdul Qayyum",
      role: "AI & ML Engineer/COFOUNDER",
      image: "/qayyum.jpg",
      bio: "Specializing in advanced machine learning models and AI-driven automation systems to solve complex business challenges.",
      socials: { linkedin: "https://www.linkedin.com/in/abdul-qayyum-ahmed/", twitter: "#", github: "#" }
    },
    {
      name: "Moiz",
      role: "SMM Manager/COFOUNDER",
      image: "/moiz.png",
      bio: "Crafting high-performance web applications with modern frontend frameworks and scalable architectures.",
      socials: { linkedin: "https://www.linkedin.com/in/abdulmoizmuhammadi/", twitter: "#", github: "https://github.com/abdulmoizmuhammadi" }
    },
    {
      name: "Anas Riaz",
      role: "Data Scientist/COFOUNDER",
      image: "/anas.jpeg",
      bio: "Unlocking insights from complex data to drive strategic decisions and optimize business outcomes.",
      socials: { linkedin: "https://www.linkedin.com/in/anas-riaz-031478271/", twitter: "#", github: "https://github.com/ANAS-alt-ctr" }
    },
    {
      name: "Hassan",
      role: "Web Developer/COFOUNDER",
      image: "/hassan.png",
      bio: "Designing robust and scalable cloud infrastructures to support enterprise-level applications.",
      socials: { linkedin: "https://www.linkedin.com/company/devoniex/", twitter: "#", github: "#" }
    }
  ];

  const leader = team[0];
  const members = team.slice(1);

  return (
    <section id="team" className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden transition-colors duration-500 text-zinc-900 dark:text-white">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm font-semibold tracking-widest text-blue-500 uppercase mb-4">Our Team</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-zinc-950 dark:text-white mb-6">Meet the Visionaries</h3>
            <p className="text-zinc-500 dark:text-zinc-500 max-w-2xl mx-auto text-lg">
              A diverse group of engineers and strategists dedicated to pushing the boundaries of what's possible in tech.
            </p>
          </motion.div>
        </div>

        {/* Leader Section */}
        <div className="flex justify-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <Card3D>
              <div className="group relative w-full h-full">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-all duration-500 group-hover:border-blue-500/50 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]">
                  <img 
                    src={leader.image} 
                    alt={leader.name}
                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex justify-between items-end">
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-1">{leader.name}</h4>
                        <p className="text-white text-base font-medium mb-4">{leader.role}</p>
                      </div>
                    </div>
                    
                    <p className="text-zinc-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 mb-6">
                      {leader.bio}
                    </p>
    
                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      <a href={leader.socials.linkedin} className="text-zinc-400 hover:text-white transition-colors">
                        <Linkedin className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card3D>
          </motion.div>
        </div>

        {/* members grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card3D>
                <div className="group relative w-full h-full">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-all duration-500 group-hover:border-blue-500/50 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="flex justify-between items-end">
                        <div>
                          <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                          <p className="text-white text-sm font-medium mb-4">{member.role}</p>
                        </div>
                      </div>
                      
                      <p className="text-zinc-300 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 mb-6">
                        {member.bio}
                      </p>
    
                      <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        <a href={member.socials.linkedin} className="text-zinc-300 hover:text-white transition-colors">
                          <Linkedin className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-2 p-1 pr-6 rounded-full bg-zinc-900 border border-zinc-800">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-zinc-800" />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                +12
              </div>
            </div>
            <p className="text-zinc-400 text-sm font-medium ml-4">
              Join our growing team of <span className="text-white">15+ specialists</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
