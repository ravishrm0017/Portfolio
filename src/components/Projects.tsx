import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ExternalLink, Terminal, Layout, Gamepad2 } from 'lucide-react';

const projects = [
  {
    name: "Sales Performance Dashboard",
    stack: "Python, SQL, Power BI",
    icon: <Layout className="text-emerald-400" />,
    highlights: [
      "Collected, cleaned, and transformed raw sales data from multiple sources using Python and SQL.",
      "Built Power BI dashboards to support business strategy and sales forecasting.",
      "Conducted statistical analysis to identify key sales performance trends and insights.",
      "Identified sales trends and anomalies to support marketing and business strategy decisions."
    ]
  },
  {
    name: "ATM Simulation Mini Project",
    stack: "Python Programming",
    icon: <Terminal className="text-teal-400" />,
    highlights: [
      "Developed a console-based ATM simulation using Python to strengthen programming and logic-building skills.",
      "Implemented functions for login authentication, balance inquiry, deposit, withdrawal, and transaction history.",
      "Applied control statements, loops, and error handling to ensure data integrity and security."
    ]
  },
  {
    name: "Quiz Game",
    stack: "Python, Streamlit, GitHub",
    icon: <Gamepad2 className="text-cyan-400" />,
    highlights: [
      "Created an interactive quiz application in Python featuring question logic and real-time score analytics.",
      "Deployed using Streamlit with user-friendly UI for accessibility and data visualization.",
      "Managed version control via GitHub ensuring organized code and collaborative workflow."
    ]
  }
];

export const Projects: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-sm font-mono text-emerald-500 uppercase tracking-[0.3em] mb-4">Portfolio</h2>
        <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">Featured <span className="text-white/30">Projects</span></h3>
      </div>

      <div className="space-y-4">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`glass overflow-hidden rounded-[2rem] transition-all duration-500 ${expandedIndex === i ? 'ring-1 ring-emerald-500/30' : ''}`}
          >
            <button
              onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
              className="w-full p-8 flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {project.icon}
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-display font-bold mb-1">{project.name}</h4>
                  <p className="text-sm font-mono text-white/40">{project.stack}</p>
                </div>
              </div>
              <motion.div
                animate={{ rotate: expandedIndex === i ? 180 : 0 }}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 group-hover:text-white transition-colors"
              >
                <ChevronDown size={20} />
              </motion.div>
            </button>

            <AnimatePresence>
              {expandedIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <div className="px-8 pb-8 pt-2">
                    <div className="h-[1px] bg-white/10 mb-8" />
                    <ul className="space-y-4 mb-8">
                      {project.highlights.map((highlight, idx) => (
                        <motion.li 
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex gap-4 text-white/60 leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                          {highlight}
                        </motion.li>
                      ))}
                    </ul>
                    <div className="flex gap-4">
                      <button className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium hover:bg-white/10 transition-colors flex items-center gap-2">
                        View Details <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
