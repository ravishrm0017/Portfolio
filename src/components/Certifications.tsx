import React from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2 } from 'lucide-react';

const certifications = [
  {
    name: "Data Analytics Certificate",
    issuer: "EPC Institute",
    date: "2025",
    summary: "Hands-on projects covering Python, SQL, Power BI, and Excel-based analysis."
  },
  {
    name: "Python",
    issuer: "CodeWithHarry",
    summary: "Built supervised learning models using Scikit-learn"
  }
];

export const Certifications: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-sm font-mono text-emerald-500 uppercase tracking-[0.3em] mb-4">Credentials</h2>
        <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">Professional <span className="text-white/30">Validation</span></h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass p-8 rounded-3xl flex items-start gap-6 group hover:glow-emerald transition-all duration-500"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Award className="text-emerald-400" size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h4 className="text-xl font-display font-bold">{cert.name}</h4>
                <CheckCircle2 size={16} className="text-emerald-500" />
              </div>
              <p className="text-sm text-white/40 mb-4 font-medium uppercase tracking-wider">{cert.issuer} {cert.date && `• ${cert.date}`}</p>
              <p className="text-sm text-white/60 leading-relaxed">{cert.summary}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
