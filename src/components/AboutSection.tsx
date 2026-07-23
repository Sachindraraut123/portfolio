import React from 'react';
import { USER_PROFILE } from '../data/portfolioData';
import { 
  Code2, 
  Layers, 
  Database, 
  Layout, 
  Zap, 
  CheckCircle, 
  Globe2, 
  Mail, 
  Sparkles,
  Server,
  FileCode,
  Terminal,
  Cpu
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const highlights = [
    {
      title: "Full-Stack Development",
      description: "Building scalable web architectures from dynamic PHP backends to interactive HTML/CSS/JavaScript frontends.",
      icon: Server,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Interactive UI Design",
      description: "Crafting fluid, intuitive, responsive user interfaces with focus on micro-interactions and mobile usability.",
      icon: Layout,
      color: "from-cyan-500 to-blue-500"
    },
    {
      title: "Database Architecture",
      description: "Designing efficient relational SQL database models, indexes, and parameterized query execution.",
      icon: Database,
      color: "from-emerald-500 to-teal-600"
    },
    {
      title: "Python & Java Logic",
      description: "Writing high-efficiency scripts, automated web pipelines, and object-oriented backend solutions.",
      icon: Terminal,
      color: "from-amber-500 to-orange-600"
    }
  ];

  return (
    <section id="about" className="py-20 relative bg-slate-50/50 dark:bg-slate-950/50 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Sachindra Raut</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Bridging Design Elegance with Robust Full-Stack Engineering
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Passionate developer focused on constructing seamless user journeys powered by structured SQL databases, efficient server logic, and responsive UI layouts.
          </p>
        </div>

        {/* Top Grid: Bio + Quick Profile Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Bio Text */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Code2 className="w-6 h-6 text-cyan-500" />
              <span>Engineering Full-Stack Web Experiences</span>
            </h3>
            
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Hello! I'm <strong className="text-slate-900 dark:text-white">Sachindra Raut</strong>, a full-stack web developer dedicated to turning ideas into functional, pixel-perfect web applications. My core expertise lies in crafting clean code using <strong className="text-blue-600 dark:text-cyan-400">HTML5, CSS3, Python, Java, PHP, and SQL</strong>.
            </p>

            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Whether building a relational database schema for an e-commerce platform, developing a RESTful API in PHP or Python, or fine-tuning CSS grid layouts for mobile responsiveness, my priority is delivering performant code and intuitive UI design.
            </p>

            {/* Checklist items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Responsive & Fluid Mobile Layouts</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>PHP & SQL Relational Data Architecture</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Python Scrapers & Automation Workflows</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Java Object-Oriented Backend Logic</span>
              </div>
            </div>
          </div>

          {/* Developer Specs Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h4 className="text-lg font-bold text-white">Developer Specs</h4>
                  <p className="text-xs text-slate-400">Sachindra Raut - Quick Summary</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold">
                  v2026.1
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center py-1 border-b border-slate-800/60">
                  <span className="text-slate-400 font-medium">Name:</span>
                  <span className="font-semibold text-white">Sachindra Raut</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-800/60">
                  <span className="text-slate-400 font-medium">Primary Email:</span>
                  <a 
                    href="mailto:rautsachindra69@gmail.com" 
                    className="font-semibold text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>rautsachindra69@gmail.com</span>
                  </a>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-800/60">
                  <span className="text-slate-400 font-medium">Role:</span>
                  <span className="font-semibold text-emerald-400">Full-Stack Web Developer</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-800/60">
                  <span className="text-slate-400 font-medium">Core Tech Stack:</span>
                  <span className="font-semibold text-cyan-300 font-mono text-xs">HTML, CSS, PHP, SQL, Python, Java</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-400 font-medium">Availability:</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Open for Hire</span>
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <a
                href="#contact"
                className="block text-center w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-md transition-all duration-200"
              >
                Send Direct Message
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Highlights Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${item.color} p-3 text-white mb-5 shadow-md`}>
                  <Icon className="w-full h-full" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-500 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
