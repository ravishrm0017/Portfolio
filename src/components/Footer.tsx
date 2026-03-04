import React from 'react';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl font-display font-bold mb-6 tracking-tighter">Let's <span className="text-gradient">Connect</span></h2>
          <p className="text-white/40 max-w-sm mb-10 leading-relaxed">
            I'm always open to discussing new data projects, internship opportunities, or just talking about the latest in AI and analytics.
          </p>
          <div className="space-y-4">
            <a href="mailto:ravishrm0017@gmail.com" className="flex items-center gap-4 text-white/60 hover:text-emerald-400 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail size={18} />
              </div>
              ravishrm0017@gmail.com
            </a>
            <a href="tel:+919354594339" className="flex items-center gap-4 text-white/60 hover:text-emerald-400 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone size={18} />
              </div>
              +91-9354594339
            </a>
          </div>
        </div>

        <div className="flex flex-col md:items-end justify-between">
          <div className="flex gap-4">
            <a href="https://linkedin.com/in/ravishrm0017" target="_blank" className="w-14 h-14 rounded-2xl glass glass-hover flex items-center justify-center text-white/60 hover:text-white transition-all">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/ravishrm0017" target="_blank" className="w-14 h-14 rounded-2xl glass glass-hover flex items-center justify-center text-white/60 hover:text-white transition-all">
              <Github size={24} />
            </a>
          </div>
          
          <div className="mt-12 md:mt-0 text-left md:text-right">
            <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] mb-2">Designed & Built by</p>
            <p className="text-sm font-display font-bold text-white/40 tracking-tighter">Ravi Sharma © 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
