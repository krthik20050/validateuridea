"use client";

import { Calendar as CalendarIcon, Clock, Users, Plus, LayoutDashboard, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ArtifactPreviewProps {
  phase: 'ideation' | 'engineering' | 'preview';
}

export default function ArtifactPreview({ phase }: ArtifactPreviewProps) {
  if (phase !== 'preview') {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black">
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="w-32 h-32 rounded-full border-t border-r border-[#FF5F1F]/50 flex items-center justify-center"
        >
          <motion.div 
            animate={{ rotate: -360 }} 
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="w-24 h-24 rounded-full border-b border-l border-[#00F0FF]/50"
          />
        </motion.div>
        <div className="absolute font-mono text-[10px] text-slate-400 tracking-[0.3em] uppercase">
          Compiling
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-full w-full bg-white flex text-slate-900 overflow-hidden font-sans"
    >
      {/* Mock App Sidebar */}
      <div className="w-64 bg-slate-50 border-r border-slate-200 p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-8 text-[#0F0F0F]">
          <CalendarIcon className="w-5 h-5 text-[#00F0FF]" />
          <span className="font-bold text-sm">CalSync MVP</span>
        </div>

        <nav className="space-y-1 flex-1">
          <a href="#" className="flex items-center gap-3 px-3 py-2 bg-slate-200/50 text-slate-900 rounded-md text-sm font-medium">
            <LayoutDashboard className="w-4 h-4 text-slate-500" /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md text-sm font-medium transition-colors">
            <Clock className="w-4 h-4 text-slate-400" /> Schedule
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md text-sm font-medium transition-colors">
            <Users className="w-4 h-4 text-slate-400" /> Team
          </a>
        </nav>

        <div className="mt-auto pt-4 border-t border-slate-200">
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md text-sm font-medium transition-colors">
            <Settings className="w-4 h-4 text-slate-400" /> Settings
          </a>
        </div>
      </div>

      {/* Mock App Main */}
      <div className="flex-1 flex flex-col bg-white">
        <header className="h-16 border-b border-slate-200 flex items-center justify-between px-8">
          <h1 className="text-xl font-bold text-slate-800">October 2026</h1>
          <button className="flex items-center gap-2 bg-[#0F0F0F] hover:bg-[#1a1a1a] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4 text-[#00F0FF]" /> New Event
          </button>
        </header>
        
        <main className="flex-1 p-8">
          <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-xl overflow-hidden border border-slate-200">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} className="bg-slate-50 py-3 text-center text-xs font-semibold text-slate-500 uppercase">
                {day}
              </div>
            ))}
            
            {/* Mock Calendar Grid */}
            {Array.from({ length: 35 }).map((_, i) => (
              <div key={i} className="bg-white min-h-[100px] p-2 hover:bg-slate-50 transition-colors">
                <span className={`text-xs font-medium ${i === 14 ? 'w-6 h-6 flex items-center justify-center bg-[#FF5F1F] text-white rounded-full' : 'text-slate-500'}`}>
                  {(i % 31) + 1}
                </span>
                
                {i === 14 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-2 text-[10px] bg-[#00F0FF]/10 text-[#0F0F0F] border border-[#00F0FF]/30 px-2 py-1 rounded font-medium truncate"
                  >
                    10:00 AM - Design Sync
                  </motion.div>
                )}
                {i === 16 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="mt-2 text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded font-medium truncate border border-slate-200"
                  >
                    2:30 PM - Roadmap Review
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </main>
      </div>
    </motion.div>
  );
}
