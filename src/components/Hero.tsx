import React, { useState } from 'react';
import { USER_PROFILE } from '../data/portfolioData';
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Instagram, 
  Twitter, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  Code2, 
  Terminal, 
  Database, 
  FileCode, 
  Palette, 
  Cpu, 
  Server, 
  Download,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const corePills = [
    { name: "HTML5 & CSS3", icon: FileCode, color: "text-orange-400 bg-orange-500/10 border-orange-500/30" },
    { name: "PHP", icon: Server, color: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
    { name: "SQL", icon: Database, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30" },
    { name: "Python", icon: Terminal, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
    { name: "Java", icon: Cpu, color: "text-red-400 bg-red-500/10 border-red-500/30" },
    { name: "Interactive UI", icon: Palette, color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30" }
  ];

  const handleDownloadCV = () => {
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
    // Create a virtual file download for Sachindra's resume info
    const content = `================================================
SACHINDRA RAUT - FULL STACK DEVELOPER
Email: rautsachindra69@gmail.com
Skills: HTML5, CSS3, Python, Java, PHP, SQL, Full Stack, Interactive UI
GitHub: https://github.com/sachindraraut
LinkedIn: https://linkedin.com/in/sachindraraut
================================================
SUMMARY:
Full-stack web developer specializing in performant backend systems with PHP,
Python, Java, and SQL, paired with responsive, highly interactive front-end designs.
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sachindra_Raut_Developer_Profile.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Glow Spheres */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Intro */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Available for Full-Stack & UI Projects</span>
            </div>

            {/* Name Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 bg-clip-text text-transparent">Sachindra Raut</span>
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-300">
                Full-Stack Web Developer & UI Craftsman
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              I specialize in building responsive web applications using <strong className="text-slate-900 dark:text-white font-semibold">HTML, CSS, Python, Java, PHP, and SQL</strong>. Focusing on interactive UI design for seamless, modern user experiences.
            </p>

            {/* Tech Stack Pills */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500 mb-3">
                Core Stack Expertise
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {corePills.map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <div
                      key={pill.name}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${pill.color} transition-transform hover:scale-105 cursor-default`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{pill.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                id="hero-contact-btn"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-300 dark:border-slate-700/80 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-cyan-500" />
                <span>Contact Me</span>
              </a>

              <button
                onClick={handleDownloadCV}
                id="hero-download-cv-btn"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold text-sm border border-slate-300/80 dark:border-slate-800 transition-all duration-200 flex items-center justify-center gap-2"
                title="Download Sachindra Raut Resume Profile"
              >
                <Download className="w-4 h-4 text-blue-500" />
                <span>Download Profile</span>
              </button>
            </div>

            {/* Social Profile Links */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-medium text-slate-400 dark:text-slate-500 mr-1">Connect:</span>
              <a
                href={USER_PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                id="hero-social-github"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-200 dark:border-slate-700/60 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={USER_PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                id="hero-social-linkedin"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700/60 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={USER_PROFILE.socials.facebook}
                target="_blank"
                rel="noreferrer"
                id="hero-social-facebook"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700/60 transition-colors"
                aria-label="Facebook Profile"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={USER_PROFILE.socials.instagram}
                target="_blank"
                rel="noreferrer"
                id="hero-social-instagram"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-pink-500 dark:hover:text-pink-400 border border-slate-200 dark:border-slate-700/60 transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={USER_PROFILE.socials.twitter}
                target="_blank"
                rel="noreferrer"
                id="hero-social-twitter"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-sky-400 dark:hover:text-sky-400 border border-slate-200 dark:border-slate-700/60 transition-colors"
                aria-label="Twitter Profile"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: Avatar Photo Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-sm sm:max-w-md">
              
              {/* Outer Decorative Glow Gradient Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 opacity-70 group-hover:opacity-100 blur-lg transition duration-500" />

              {/* Card Container */}
              <div className="relative bg-slate-900 rounded-3xl p-3 border border-slate-800 shadow-2xl overflow-hidden">
                
                {/* Photo Frame */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-800 flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src={USER_PROFILE.photoUrl}
                      alt="Sachindra Raut"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    /* Fallback Avatar Container */
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-slate-200 p-6 text-center space-y-3">
                      <div className="w-24 h-24 rounded-full bg-blue-600/20 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 font-bold text-3xl shadow-inner">
                        SR
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-white">Sachindra Raut</h3>
                        <p className="text-xs text-cyan-400 font-mono">rautsachindra69@gmail.com</p>
                      </div>
                    </div>
                  )}

                  {/* Gradient Overlay for photo bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Glass floating badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-white flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">Sachindra Raut</p>
                      <p className="text-[11px] text-cyan-400 font-mono">Full-Stack Web Dev</p>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/20 px-2 py-1 rounded-md border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Dev</span>
                    </div>
                  </div>
                </div>

                {/* Sub Card Stats */}
                <div className="grid grid-cols-2 gap-2 mt-3 pt-1">
                  <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-center">
                    <span className="block text-lg font-extrabold text-cyan-400">PHP & SQL</span>
                    <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Backend Systems</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-center">
                    <span className="block text-lg font-extrabold text-blue-400">Python & Java</span>
                    <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Core Logic</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Stats Strip */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {USER_PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-sm hover:border-blue-500/40 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                  {stat.value}
                </span>
                <div className="p-2 rounded-xl bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-cyan-400">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
              <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
