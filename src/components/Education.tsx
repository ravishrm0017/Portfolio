import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const education = [
  {
    institution: "Pt.L.R. College of Technology",
    area: "Computer Science and Engineering",
    studyType: "Bachelor of Technology",
    period: "2023 - 2027",
    score: "Expected",
    location: "Haryana"
  },
  {
    institution: "Modern Arya Public School",
    area: "Class XII (CBSE)",
    period: "2021 - 2022",
    score: "68 Percent",
    location: "Faridabad, Haryana"
  }
];

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-sm font-mono text-emerald-500 uppercase tracking-[0.3em] mb-4">Background</h2>
        <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">Academic <span className="text-white/30">Journey</span></h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {education.map((edu, i) => (
          <motion.div
            key={edu.institution}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="glass p-10 rounded-[2.5rem] relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <GraduationCap size={120} />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono uppercase tracking-widest mb-6">
                {edu.studyType || 'Schooling'}
              </div>
              <h4 className="text-2xl font-display font-bold mb-2">{edu.institution}</h4>
              <p className="text-lg text-white/60 mb-8">{edu.area}</p>
              
              <div className="flex flex-wrap gap-6 text-sm text-white/40">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-emerald-500/50" />
                  {edu.period}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-emerald-500/50" />
                  {edu.location}
                </div>
                <div className="px-3 py-1 rounded-lg bg-white/5 font-mono text-emerald-400/80">
                  {edu.score}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
