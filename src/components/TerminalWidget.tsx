import React, { useState } from 'react';
import { TERMINAL_COMMANDS } from '../data/portfolioData';
import { Terminal as TerminalIcon, CornerDownLeft, Trash2, Sparkles } from 'lucide-react';

export const TerminalWidget: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; output: string }>>([
    {
      cmd: 'whoami',
      output: TERMINAL_COMMANDS['whoami']
    },
    {
      cmd: 'help',
      output: TERMINAL_COMMANDS['help']
    }
  ]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputVal.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const output = TERMINAL_COMMANDS[trimmed] || `Command not recognized: '${trimmed}'. Type 'help' for available commands.`;
    setHistory(prev => [...prev, { cmd: trimmed, output }]);
    setInputVal('');
  };

  const executeQuickCommand = (cmd: string) => {
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    const output = TERMINAL_COMMANDS[cmd] || `Executed ${cmd}`;
    setHistory(prev => [...prev, { cmd, output }]);
  };

  return (
    <section id="terminal" className="py-20 relative bg-slate-950 text-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider border border-emerald-500/20">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Interactive CLI Console</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Developer Terminal
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Type commands or click quick action pills below to inspect Sachindra's portfolio specs.
          </p>
        </div>

        {/* Command Pill Shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {['whoami', 'skills', 'projects', 'stack', 'contact', 'clear'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => executeQuickCommand(cmd)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
            >
              <span className="text-slate-500">$</span>
              <span>{cmd}</span>
            </button>
          ))}
        </div>

        {/* Terminal Window */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
          
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs text-slate-400 ml-2">sachindra@raut-portfolio:~</span>
            </div>
            <button
              onClick={() => setHistory([])}
              className="text-slate-500 hover:text-slate-300 text-xs flex items-center gap-1"
              title="Clear Terminal"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          {/* Console Body */}
          <div className="p-4 sm:p-6 space-y-4 max-h-96 overflow-y-auto">
            {history.map((item, index) => (
              <div key={index} className="space-y-1.5">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                  <span>sachindra@raut-dev:~$</span>
                  <span className="text-white">{item.cmd}</span>
                </div>
                <pre className="whitespace-pre-wrap text-slate-300 pl-4 border-l-2 border-emerald-500/40 text-xs leading-relaxed">
                  {item.output}
                </pre>
              </div>
            ))}

            {/* Input Line */}
            <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 pt-2">
              <span className="text-emerald-400 font-bold">sachindra@raut-dev:~$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type 'help' or 'skills'..."
                className="flex-1 bg-transparent text-white font-mono focus:outline-none placeholder-slate-600"
              />
              <button type="submit" aria-label="Execute command" className="text-slate-500 hover:text-white">
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
