"use client";

import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ChatOrchestrator from '../components/ChatOrchestrator';
import ArtifactPreview from '../components/ArtifactPreview';
import AgentLog from '../components/AgentLog';

export default function Page() {
  const [activeAgent, setActiveAgent] = useState('ceo');
  const [phase, setPhase] = useState<'ideation' | 'engineering' | 'preview'>('ideation');

  const handleProjectScaffold = () => {
    // Scaffold event dispatched
    console.log("PROJECT_SCAFFOLD Dispatched");
  };

  return (
    <div className="flex h-screen bg-[#0F0F0F] text-slate-200 overflow-hidden selection:bg-[#00F0FF]/30 font-sans">
      {/* Global Background Noise */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      {/* Left: Agent Status Sidebar */}
      <Sidebar activeAgent={activeAgent} />

      {/* Middle: Chat Orchestrator */}
      <main className="flex flex-col w-[450px] z-10 border-r border-white/5 bg-[#0F0F0F] relative shadow-[20px_0_50px_rgba(0,0,0,0.5)] p-4">
        <ChatOrchestrator 
          onPhaseChange={setPhase} 
          onAgentChange={setActiveAgent} 
          onProjectScaffold={handleProjectScaffold}
        />
      </main>

      {/* Right: Live Stage Preview */}
      <section className="flex-1 bg-[#0a0a0a] relative overflow-hidden flex flex-col items-center justify-center p-8">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00F0FF]/5 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Stage Container */}
        <div className="w-full h-full max-w-5xl rounded-2xl overflow-hidden border border-white/10 bg-[#141414] shadow-2xl relative z-10 flex flex-col">
          {/* Stage Header */}
          <div className="h-10 bg-[#1a1a1a] border-b border-white/5 flex items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <div className="mx-auto bg-black/50 border border-white/5 rounded-md px-24 py-1 text-[10px] font-mono text-slate-500 tracking-widest">
              LIVE STAGE
            </div>
          </div>
          
          <div className="flex-1 relative bg-black">
            {phase === 'ideation' ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 font-mono text-sm tracking-widest uppercase">
                <div className="w-16 h-16 mb-4 rounded-full border border-white/5 flex items-center justify-center shadow-[0_0_30px_rgba(0,240,255,0.05)]">
                  <div className="w-2 h-2 bg-[#00F0FF] rounded-full animate-ping" />
                </div>
                Awaiting Ideation Completion...
              </div>
            ) : (
              <ArtifactPreview phase={phase} />
            )}
          </div>
        </div>
      </section>

      {/* Floating Agent Log (Terminal) */}
      <AgentLog phase={phase} />
    </div>
  );
}
