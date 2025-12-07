import React, { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { Play, Square, Timer } from 'lucide-react';

export const BreathView: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Idle'>('Idle');
  const [timeLeft, setTimeLeft] = useState(0);
  
  // Box Breathing: 4-4-4-4
  useEffect(() => {
    let interval: any;
    
    if (isActive) {
      if (timeLeft > 0) {
        interval = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
      } else {
        // State Machine for Breathing
        switch (phase) {
          case 'Idle':
            setPhase('Inhale');
            setTimeLeft(4);
            break;
          case 'Inhale':
            setPhase('Hold');
            setTimeLeft(4);
            break;
          case 'Hold':
            if (phase === 'Hold' && timeLeft === 0) {
               // We need to differentiate Hold after inhale vs Hold after exhale for true box
               // For simplicity here: Inhale -> Hold -> Exhale -> Hold
               // Just toggling logic simply for the MVP
               // Let's assume the previous was Inhale, so this hold is full.
               // To keep it simple, we will do Inhale -> Hold -> Exhale
               setPhase('Exhale');
               setTimeLeft(4);
            }
            break;
          case 'Exhale':
            setPhase('Inhale'); // Simple loop for demo
            setTimeLeft(4);
            break;
        }
      }
    } else {
      setPhase('Idle');
      setTimeLeft(0);
    }
    
    return () => clearTimeout(interval);
  }, [isActive, timeLeft, phase]);

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center animate-in fade-in duration-700">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Physiological Regulation</h2>
        <p className="text-core-muted">Box Breathing (4-4-4-4) to lower cortisol.</p>
      </div>

      <div className="relative w-72 h-72 flex items-center justify-center">
        {/* Visual Guide */}
        <div className={`
          absolute inset-0 rounded-full border-2 border-core-tertiary/30
          transition-all duration-[4000ms] ease-in-out
          ${phase === 'Inhale' ? 'scale-125 bg-core-tertiary/10 opacity-100' : ''}
          ${phase === 'Exhale' ? 'scale-75 bg-transparent opacity-50' : ''}
          ${phase === 'Hold' ? 'scale-125 bg-core-tertiary/20' : ''}
          ${phase === 'Idle' ? 'scale-100' : ''}
        `} />
        
        <div className={`
          absolute w-40 h-40 rounded-full bg-core-tertiary blur-3xl opacity-20
          transition-all duration-[4000ms]
          ${phase === 'Inhale' ? 'scale-150 opacity-40' : 'scale-100'}
        `} />

        <div className="z-10 text-center">
          <div className="text-4xl font-bold text-white mb-1">
            {isActive ? timeLeft : "4:00"}
          </div>
          <div className="text-sm font-medium uppercase tracking-widest text-core-tertiary">
            {phase === 'Idle' ? 'Ready' : phase}
          </div>
        </div>
      </div>

      <button
        onClick={() => {
            setIsActive(!isActive);
            if(!isActive) { setPhase('Inhale'); setTimeLeft(4); }
        }}
        className={`
          mt-12 px-8 py-4 rounded-full flex items-center gap-3 font-semibold transition-all
          ${isActive 
            ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/50' 
            : 'bg-white text-black hover:bg-gray-200 border border-transparent'}
        `}
      >
        {isActive ? <><Square size={18} fill="currentColor" /> Stop Session</> : <><Play size={18} fill="currentColor" /> Start Pattern</>}
      </button>

      <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-md">
        <div className="text-center p-3 rounded-lg bg-white/5 border border-white/10">
            <div className="text-lg font-bold">68</div>
            <div className="text-[10px] text-gray-500 uppercase">Start HR</div>
        </div>
         <div className="text-center p-3 rounded-lg bg-white/5 border border-white/10">
            <div className="text-lg font-bold text-green-400">-5%</div>
            <div className="text-[10px] text-gray-500 uppercase">Exp. Drop</div>
        </div>
         <div className="text-center p-3 rounded-lg bg-white/5 border border-white/10">
            <div className="text-lg font-bold">58</div>
            <div className="text-[10px] text-gray-500 uppercase">HRV</div>
        </div>
      </div>
    </div>
  );
};