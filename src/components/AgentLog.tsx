"use client";

import { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AgentLogProps {
  phase: string;
}

const TERMINAL_LOGS = [
  "> INITIALIZING PROJECT SCAFFOLD...",
  "> npx create-next-app@latest generated-app --typescript --tailwind",
  "✔ Validating project name",
  "✔ Installing dependencies: react, react-dom, next",
  "✔ Installing devDependencies: typescript, @types/node",
  "> npm install framer-motion lucide-react date-fns",
  "✔ Added packages in 3.4s",
  "> Building UI components...",
  "✔ Created src/components/CalendarGrid.tsx",
  "✔ Created src/components/EventModal.tsx",
  "> Compiling application...",
  "✔ Ready in 2.1s. Launching preview."
];

export default function AgentLog({ phase }: AgentLogProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase === 'engineering') {
      setIsExpanded(true);
      let step = 0;
      setLogs([]);
      const interval = setInterval(() => {
        if (step < TERMINAL_LOGS.length) {
          setLogs(prev => [...prev, TERMINAL_LOGS[step]]);
          step++;
        } else {
          clearInterval(interval);
        }
      }, 500);
      return () => clearInterval(interval);
    }
  }, [phase]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  if (phase === 'ideation' && logs.length === 0) {
    return null; // Hide completely until first build starts
  }

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed bottom-6 right-6 w-96 bg-[#0a0a0a] border border-[#FF5F1F]/30 rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(255,95,31,0.1)] z-50 transition-all duration-300 ${
        isExpanded ? 'h-72' : 'h-12'
      }`}
    >
      <div 
        className="h-12 bg-[#111111] border-b border-white/5 flex items-center justify-between px-4 cursor-pointer hover:bg-[#1a1a1a] transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <TerminalIcon className="w-4 h-4 text-[#FF5F1F]" />
          <span className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">Agent Log</span>
        </div>
        <button className="text-slate-500 hover:text-slate-300">
          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-[calc(100%-3rem)] p-4 overflow-y-auto scrollbar-thin bg-black/50"
            ref={scrollRef}
          >
            <div className="font-mono text-[11px] leading-relaxed space-y-1.5">
              {logs.map((log, i) => (
                <div 
                  key={i} 
                  className={
                    log?.startsWith?.('>') 
                      ? 'text-slate-400' 
                      : log?.startsWith?.('✔') 
                        ? 'text-[#00F0FF]' 
                        : 'text-slate-500'
                  }
                >
                  {log}
                </div>
              ))}
              {phase === 'engineering' && logs.length < TERMINAL_LOGS.length && (
                <motion.div 
                  animate={{ opacity: [1, 0] }} 
                  transition={{ repeat: Infinity, duration: 0.8 }} 
                  className="w-2 h-3 bg-[#FF5F1F] inline-block align-middle ml-1" 
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
