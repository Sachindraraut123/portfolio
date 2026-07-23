import React from 'react';
import { USER_PROFILE } from '../data/portfolioData';
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Instagram, 
  Twitter, 
  ArrowUp, 
  Heart,
  Code2
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b border-slate-800/80">
          
          {/* Logo & Tagline */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-[2px]">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-bold text-white text-lg">
                  SR
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Sachindra Raut</h3>
                <p className="text-xs text-cyan-400 font-mono">Full-Stack Web Developer</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Crafting robust web applications with HTML, CSS, Python, Java, PHP, and SQL. Focused on interactive UI design for seamless user experiences.
            </p>
          </div>

          {/* Social Icons */}
          <div className="md:col-span-6 flex flex-col md:items-end space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Connect Across Platforms
            </span>
            <div className="flex items-center gap-2">
              <a
                href={USER_PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 border border-slate-800 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={USER_PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-blue-400 hover:bg-slate-800 border border-slate-800 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={USER_PROFILE.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-blue-500 hover:bg-slate-800 border border-slate-800 transition-colors"
                aria-label="Facebook Profile"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={USER_PROFILE.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-pink-400 hover:bg-slate-800 border border-slate-800 transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={USER_PROFILE.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-sky-400 hover:bg-slate-800 border border-slate-800 transition-colors"
                aria-label="Twitter Profile"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Sachindra Raut. All rights reserved.</p>

          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with HTML, CSS, React, PHP & SQL Stack</span>
          </div>

          <button
            onClick={scrollToTop}
            id="back-to-top-btn"
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 flex items-center gap-1.5 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
