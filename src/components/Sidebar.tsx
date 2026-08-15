"use client";

import { BrainCircuit, Paintbrush, Code2, ShieldCheck, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export const agents = [
  { id: 'ceo', name: 'Validateur CEO', icon: BrainCircuit, color: 'text-[#00F0FF]', border: 'border-[#00F0FF]' },
  { id: 'design', name: 'Design Lead', icon: Paintbrush, color: 'text-fuchsia-400', border: 'border-fuchsia-400' },
  { id: 'eng', name: 'Lead Engineer', icon: Code2, color: 'text-[#FF5F1F]', border: 'border-[#FF5F1F]' },
  { id: 'qa', name: 'QA & Security', icon: ShieldCheck, color: 'text-emerald-400', border: 'border-emerald-400' },
];

interface SidebarProps {
  activeAgent: string;
}

export default function Sidebar({ activeAgent }: SidebarProps) {
  return (
    <aside className="w-64 bg-[#111111] border-r border-white/5 flex flex-col h-full z-20 relative shadow-[10px_0_30px_rgba(0,0,0,0.5)]">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-white/5 bg-[#141414]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00F0FF] to-[#FF5F1F] flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            <Activity className="w-5 h-5 text-black" />
          </div>
          <span className="font-bold text-sm tracking-widest text-white uppercase">Mission Control</span>
        </div>
      </div>

      {/* Agents List */}
      <div className="p-4 space-y-2 flex-1">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4 pl-2">Active Agents</h3>
        
        {agents.map((agent) => {
          const isActive = activeAgent === agent.id;
          
          return (
            <div 
              key={agent.id}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 relative overflow-hidden ${
                isActive 
                  ? 'bg-[#1a1a1a] border border-white/10 shadow-lg' 
                  : 'hover:bg-white/5 border border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeGlow"
                  className={`absolute inset-0 bg-gradient-to-r ${
                    agent.id === 'ceo' ? 'from-[#00F0FF]/10' : agent.id === 'eng' ? 'from-[#FF5F1F]/10' : 'from-white/5'
                  } to-transparent`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
              
              <div className={`relative z-10 p-2 rounded-lg ${isActive ? `bg-black/50 border ${agent.border}/30` : ''}`}>
                <agent.icon className={`w-4 h-4 ${isActive ? agent.color : 'text-slate-400'}`} />
                {isActive && (
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      agent.id === 'ceo' ? 'bg-[#00F0FF]' : agent.id === 'eng' ? 'bg-[#FF5F1F]' : 'bg-white'
                    }`}></span>
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                      agent.id === 'ceo' ? 'bg-[#00F0FF]' : agent.id === 'eng' ? 'bg-[#FF5F1F]' : 'bg-white'
                    }`}></span>
                  </span>
                )}
              </div>
              
              <div className="relative z-10 flex flex-col">
                <span className={`text-xs font-semibold tracking-wider ${isActive ? 'text-white' : 'text-slate-400'}`}>
                  {agent.name}
                </span>
                <span className={`text-[10px] font-mono mt-0.5 ${isActive ? agent.color : 'text-slate-500'}`}>
                  {isActive ? (agent.id === 'eng' ? 'CODING_IN_PROGRESS' : 'THINKING...') : 'IDLE'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* System Status */}
      <div className="p-4 border-t border-white/5 bg-[#141414]">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 uppercase tracking-wider">
          <span>System Status</span>
          <span className="text-emerald-400">Online</span>
        </div>
      </div>
    </aside>
  );
}
