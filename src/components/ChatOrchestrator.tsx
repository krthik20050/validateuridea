"use client";

import { useState, useEffect, useRef } from 'react';
import { Send, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { agents } from './Sidebar';

interface Message {
  id: string;
  role: 'user' | 'agent';
  agentId?: string;
  content: string | React.ReactNode;
}

interface ChatOrchestratorProps {
  onPhaseChange: (phase: 'ideation' | 'engineering' | 'preview') => void;
  onAgentChange: (agentId: string) => void;
  onProjectScaffold: () => void;
}

export default function ChatOrchestrator({ onPhaseChange, onAgentChange, onProjectScaffold }: ChatOrchestratorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'agent',
      agentId: 'ceo',
      content: "Mission Control initialized. What is the name of the software startup we are building?",
    }
  ]);
  const [input, setInput] = useState('');
  const [questionCount, setQuestionCount] = useState(0);
  const [phase, setPhase] = useState<'ideation' | 'engineering' | 'preview'>('ideation');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || phase !== 'ideation') return;

    const userMsg = input;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMsg }]);
    setInput('');
    
    const currentCount = questionCount + 1;
    setQuestionCount(currentCount);

    if (currentCount === 1) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'agent',
          agentId: 'ceo',
          content: "Excellent name. Who exactly is the target audience for this product?",
        }]);
      }, 1000);
    } else if (currentCount === 2) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'agent',
          agentId: 'ceo',
          content: "Understood. What is the single most important Key Feature for the MVP?",
        }]);
      }, 1000);
    } else if (currentCount === 3) {
      // Trigger Handoff!
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'agent',
          agentId: 'ceo',
          content: "Requirements locked. Ideation complete. Generating PRD and triggering PROJECT_SCAFFOLD.",
        }]);
        
        setTimeout(() => triggerHandoff(), 1500);
      }, 1000);
    }
  };

  const triggerHandoff = () => {
    setPhase('engineering');
    onPhaseChange('engineering');
    onAgentChange('eng');
    
    // Add PRD Artifact
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'agent',
      agentId: 'eng',
      content: (
        <div className="bg-[#111111] border border-[#00F0FF]/30 rounded-xl p-5 mt-2 shadow-[0_0_20px_rgba(0,240,255,0.05)] backdrop-blur-md">
          <div className="flex items-center gap-2 mb-3 text-[#00F0FF]">
            <FileText className="w-4 h-4" />
            <span className="font-semibold text-sm tracking-wider uppercase">PRD.md Generated</span>
          </div>
          <ul className="text-sm text-slate-400 space-y-2 list-disc pl-5 marker:text-[#FF5F1F]">
            <li>Framework: Next.js + Tailwind CSS</li>
            <li>Design: Industrial Premium</li>
            <li>Status: Build Triggered</li>
          </ul>
        </div>
      )
    }]);

    onProjectScaffold();
  };

  return (
    <div className="flex flex-col h-full bg-[#0F0F0F] rounded-2xl border border-white/5 overflow-hidden shadow-2xl relative z-10">
      {/* Subtle Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      {/* Header */}
      <div className="px-6 py-4 border-b border-white/5 bg-[#141414] flex items-center justify-between relative z-10">
        <div>
          <h2 className="text-xs font-bold text-slate-300 tracking-[0.2em] uppercase">Orchestrator Core</h2>
          <p className="text-[10px] font-mono text-[#FF5F1F] mt-1 tracking-wider uppercase">Status: {phase}</p>
        </div>
        {phase === 'ideation' && (
          <div className="text-xs font-mono text-[#00F0FF] bg-[#00F0FF]/10 px-3 py-1.5 rounded-full border border-[#00F0FF]/20 shadow-[0_0_10px_rgba(0,240,255,0.1)]">
            {questionCount}/3 Questions
          </div>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin relative z-10">
        <AnimatePresence>
          {messages.map((msg) => {
            const agent = agents.find(a => a.id === msg.agentId);
            return (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                key={msg.id} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                {msg.role === 'agent' && agent && (
                  <div className="flex items-center gap-2 mb-2 ml-1">
                    <agent.icon className="w-4 h-4 text-[#FF5F1F]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">{agent.name}</span>
                  </div>
                )}
                <div 
                  className={`max-w-[85%] px-5 py-4 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#1a1a1a] border border-white/10 text-slate-200 rounded-2xl rounded-tr-sm shadow-md' 
                      : `bg-[#141414] border border-[#00F0FF]/10 text-slate-300 rounded-2xl rounded-tl-sm shadow-[0_4px_20px_rgba(0,0,0,0.5)]`
                  }`}
                >
                  {typeof msg.content === 'string' ? msg.content : msg.content}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="p-4 bg-[#141414] border-t border-white/5 relative z-10">
        <form onSubmit={handleSend} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={phase !== 'ideation'}
            placeholder={phase === 'ideation' ? "Enter response..." : "SYSTEM LOCKED. AUTO-BUILD IN PROGRESS..."}
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl pl-5 pr-12 py-3.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#00F0FF]/50 focus:ring-1 focus:ring-[#00F0FF]/50 transition-all disabled:opacity-50 font-medium"
          />
          <button 
            type="submit"
            disabled={!input.trim() || phase !== 'ideation'}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 text-[#00F0FF] hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
