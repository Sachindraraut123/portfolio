import React, { useState } from 'react';
import { SKILLS_LIST } from '../data/portfolioData';
import { Skill } from '../types';
import { 
  Sparkles, 
  Code2, 
  Database, 
  Server, 
  Palette, 
  CheckCircle2, 
  ArrowRight,
  Terminal,
  Cpu,
  FileCode,
  Smartphone
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(SKILLS_LIST[0]);

  const categories = ['All', 'Languages', 'Frontend & UI', 'Backend & DB', 'Tools & Methods'];

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS_LIST
    : SKILLS_LIST.filter(s => s.category === selectedCategory);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'FileCode': return FileCode;
      case 'Palette': return Palette;
      case 'Server': return Server;
      case 'Database': return Database;
      case 'Terminal': return Terminal;
      case 'Cpu': return Cpu;
      case 'Sparkles': return Sparkles;
      case 'Smartphone': return Smartphone;
      default: return Code2;
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Full-Stack Skillset & Technical Stack
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Detailed proficiency breakdown across modern web standards, server-side languages, and database engineering.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              id={`skill-tab-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Layout: Skills Cards + Selected Detail Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Skills List Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredSkills.map((skill) => {
              const IconComp = getIconComponent(skill.icon);
              const isSelected = selectedSkill?.name === skill.name;

              return (
                <div
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-blue-600/10 dark:bg-blue-600/15 border-blue-500 shadow-md ring-2 ring-blue-500/30'
                      : 'bg-white dark:bg-slate-900/80 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${skill.color} text-white shadow-sm`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                          {skill.name}
                        </h3>
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {skill.category}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400">
                      {skill.proficiency}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Interactive Skill Detail & Architecture Blueprint */}
          <div className="lg:col-span-5">
            {selectedSkill && (
              <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-6 sticky top-28">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                  <div className={`p-3 rounded-2xl bg-gradient-to-tr ${selectedSkill.color} text-white shadow-lg`}>
                    {React.createElement(getIconComponent(selectedSkill.icon), { className: "w-6 h-6" })}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{selectedSkill.name}</h3>
                    <span className="text-xs text-cyan-400 font-mono">Proficiency: {selectedSkill.proficiency}%</span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedSkill.description}
                </p>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Expertise Highlights:</h4>
                  <ul className="space-y-2">
                    {selectedSkill.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture Flow Box */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    Full-Stack Integration Layer
                  </span>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30">HTML/CSS UI</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                    <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30">PHP/Python API</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                    <span className="px-2.5 py-1 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">SQL DB</span>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
