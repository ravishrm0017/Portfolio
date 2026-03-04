import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Splash } from './components/Splash';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <main className="relative min-h-screen selection:bg-emerald-500/30">
      <AnimatePresence mode="wait">
        {showSplash ? (
          <Splash key="splash" onComplete={() => setShowSplash(false)} />
        ) : (
          <div key="content" className="relative">
            <AnimatedBackground />
            <Navbar />
            <Hero />
            <div className="space-y-20">
              <Skills />
              <Projects />
              <Education />
              <Certifications />
              
              {/* Additional Content Section to ensure 100% completeness */}
              <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="mb-12">
                  <h2 className="text-sm font-mono text-emerald-500 uppercase tracking-[0.3em] mb-4">Meta</h2>
                  <h3 className="text-4xl font-display font-bold tracking-tighter">Additional <span className="text-white/30">Details</span></h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="glass p-8 rounded-3xl">
                    <h4 className="text-lg font-display font-bold mb-6 text-emerald-400">Professional Summary</h4>
                    <p className="text-white/60 leading-relaxed">
                      Detail-oriented Data Analyst Intern with a strong foundation in data analytics, statistical analysis, and data modeling. Skilled in using Python(Numpy and Pandas), SQL, Excel(lookup Function, Logical and Conditional Analysis, Pivot Table), and Power BI to analyze and visualize datasets for data-driven decision-making.
                    </p>
                  </div>
                  <div className="glass p-8 rounded-3xl">
                    <h4 className="text-lg font-display font-bold mb-6 text-emerald-400">Soft Skills & Impact</h4>
                    <ul className="space-y-4">
                      {[
                        "Ability to present data insights clearly to both technical and non-technical stakeholders.",
                        "Experienced in collaborating with peers and mentors during academic and project work.",
                        "Skilled at analyzing complex data challenges and finding structured solutions.",
                        "Quick learner with enthusiasm for new technologies, tools, and analytical techniques.",
                        "Capable of balancing multiple tasks and meeting project deadlines effectively."
                      ].map((item, i) => (
                        <li key={i} className="flex gap-3 text-sm text-white/50">
                          <span className="text-emerald-500">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>
            <Footer />
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
