import { Logo } from '../constants';
import { Linkedin, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 dark:bg-black pt-20 pb-10 border-t border-zinc-200 dark:border-white/5 transition-colors duration-500 relative overflow-hidden">
      {/* Subtle gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-5">
            <Logo />
            <p className="text-zinc-600 dark:text-zinc-500 text-sm max-w-xs leading-relaxed">
              Empowering businesses through cutting-edge technology and AI automation.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Linkedin, href: "https://www.linkedin.com/company/devoniex/", label: "LinkedIn" },
                { Icon: Instagram, href: "https://www.instagram.com/devonixsolutions?utm_source=qr&igsh=bWlsYmt1ZmRtbXg0", label: "Instagram" },
              ].map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 bg-zinc-200 dark:bg-white/5 rounded-full flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-300 dark:hover:bg-white/10 hover:scale-110 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold mb-6 text-sm tracking-wide">Services</h4>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-500">
              {["AI Automation", "Web Development", "SaaS Solutions", "Digital Strategy"].map((item) => (
                <li key={item}>
                  <a href="#services" className="hover:text-zinc-950 dark:hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Agency */}
          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold mb-6 text-sm tracking-wide">Agency</h4>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-500">
              {[
                { label: "About Us", href: "#about" },
                { label: "Process", href: "#process" },
                { label: "Our Team", href: "#team" },
                { label: "Contact", href: "#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-zinc-950 dark:hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold mb-2 text-sm tracking-wide">Newsletter</h4>
            <p className="text-zinc-600 dark:text-zinc-500 text-sm mb-5">Get the latest tech insights & AI news.</p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                try {
                  const res = await fetch('/api/newsletter', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email }),
                  });
                  if (res.ok) {
                    alert('🎉 Thanks for subscribing!');
                    form.reset();
                  } else {
                    alert('Subscription failed. Please try again.');
                  }
                } catch {
                  alert('Connection error. Please try again later.');
                }
              }}
              className="relative"
            >
              <input
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                className="w-full bg-white dark:bg-white/5 border border-zinc-300 dark:border-white/10 rounded-xl px-4 py-3 pr-16 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 px-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg text-xs font-bold hover:shadow-md hover:shadow-blue-500/30 transition-all duration-200"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-zinc-200 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 dark:text-zinc-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Devonix Technology Agency. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-zinc-500 dark:text-zinc-600">
            <a href="#" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
