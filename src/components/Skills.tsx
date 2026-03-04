import React from 'react';
import { motion } from 'motion/react';
import { Code2, BarChart3, Database, Wrench, Brain, Users } from 'lucide-react';

const skills = [
  {
    category: "Programming",
    icon: <Code2 className="text-emerald-400" />,
    items: ["Python (Numpy, Pandas)", "SQL"]
  },
  {
    category: "Data Visualization",
    icon: <BarChart3 className="text-teal-400" />,
    items: ["Power BI", "Excel (Lookup, Pivot Tables, Conditional Analysis)"]
  },
  {
    category: "Databases",
    icon: <Database className="text-cyan-400" />,
    items: ["MySQL"]
  },
  {
    category: "Tools & Platforms",
    icon: <Wrench className="text-blue-400" />,
    items: ["Streamlit", "GitHub", "VS Code"]
  },
  {
    category: "Analytical Skills",
    icon: <Brain className="text-purple-400" />,
    items: ["Data Cleaning", "Dashboarding", "Statistics", "Data Modeling", "EDA"]
  },
  {
    category: "Soft Skills",
    icon: <Users className="text-pink-400" />,
    items: ["Communication", "Teamwork", "Problem-Solving", "Adaptability", "Time Management"]
  }
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div>
          <h2 className="text-sm font-mono text-emerald-500 uppercase tracking-[0.3em] mb-4">Expertise</h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">Technical <span className="text-white/30">Arsenal</span></h3>
        </div>
        <p className="max-w-md text-white/40 text-sm leading-relaxed">
          A comprehensive set of tools and methodologies leveraged to extract meaningful insights from raw data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass glass-hover p-8 rounded-3xl group"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              {skill.icon}
            </div>
            <h4 className="text-xl font-display font-bold mb-4">{skill.category}</h4>
            <div className="flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span 
                  key={item}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[11px] font-medium text-white/50 group-hover:text-white/80 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
