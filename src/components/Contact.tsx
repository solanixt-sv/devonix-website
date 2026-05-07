import { motion } from 'motion/react';
import { Send, Mail, MapPin, Phone, Instagram, Linkedin } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormStatus('sent');
        (e.target as HTMLFormElement).reset();
      } else {
        const err = await response.json();
        alert(err.error || 'Something went wrong. Please try again.');
        setFormStatus('idle');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to connect to the server. Please check your connection.');
      setFormStatus('idle');
    } finally {
      setTimeout(() => {
        if (formStatus === 'sent') setFormStatus('idle');
      }, 3000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-zinc-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 rounded-[40px] overflow-hidden p-8 md:p-12 lg:p-20 relative">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold text-zinc-950 dark:text-white mb-6">Let's build <br />something new.</h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-10 max-w-md">
                Ready to take your agency to the next level? Fill out the form and we'll get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300">
                  <div className="w-10 h-10 bg-zinc-200 dark:bg-white/5 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <span>devonix110@gmail.com</span>
                </div>
                <div className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300">
                  <div className="w-10 h-10 bg-zinc-200 dark:bg-white/5 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-500" />
                  </div>
                  <span>Sindh, Karachi, Pakistan</span>
                </div>
                <div className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300">
                  <div className="w-10 h-10 bg-zinc-200 dark:bg-white/5 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5 text-blue-600" />
                  </div>
                  <span>03402631961</span>
                </div>
                <a 
                  href="https://www.linkedin.com/company/devoniex/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300 group hover:text-blue-500 transition-colors"
                >
                  <div className="w-10 h-10 bg-zinc-200 dark:bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-blue-500/10 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span>Devonix on LinkedIn</span>
                </a>
                <a 
                  href="https://www.instagram.com/devonixsolutions?utm_source=qr&igsh=bWlsYmt1ZmRtbXg0" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300 group hover:text-pink-500 transition-colors"
                >
                  <div className="w-10 h-10 bg-zinc-200 dark:bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-pink-500/10 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <span>@devonixsolutions</span>
                </a>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-500 uppercase tracking-widest ml-1">Name</label>
                    <input 
                      name="name"
                      type="text" 
                      required
                      className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl px-6 py-4 text-zinc-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-500 uppercase tracking-widest ml-1">Email</label>
                    <input 
                      name="email"
                      type="email" 
                      required
                      className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl px-6 py-4 text-zinc-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-500 uppercase tracking-widest ml-1">Subject</label>
                  <select name="subject" className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl px-6 py-4 text-zinc-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer">
                    <option className="bg-white dark:bg-zinc-900">AI Automation</option>
                    <option className="bg-white dark:bg-zinc-900">Web Development</option>
                    <option className="bg-white dark:bg-zinc-900">Lead Generation</option>
                    <option className="bg-white dark:bg-zinc-900">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-500 uppercase tracking-widest ml-1">Message</label>
                  <textarea 
                    name="message"
                    rows={4}
                    required
                    className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl px-6 py-4 text-zinc-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button 
                   disabled={formStatus !== 'idle'}
                   className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                     formStatus === 'sent' ? 'bg-blue-600 text-white' : 'bg-zinc-950 dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200'
                   }`}
                >
                  {formStatus === 'idle' && (
                    <>
                      Send Message <Send className="w-4 h-4" />
                    </>
                  )}
                  {formStatus === 'sending' && "Sending..."}
                  {formStatus === 'sent' && "Message Sent!"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
