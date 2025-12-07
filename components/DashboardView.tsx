import React from 'react';
import { Card } from './ui/Card';
import { ProgressRing } from './ui/ProgressRing';
import { AppData } from '../types';
import { BrainCircuit, Activity, Zap, Battery } from 'lucide-react';

interface DashboardViewProps {
  data: AppData;
  onNavigate: (view: any) => void;
  onRequestInsight: () => void;
  insightLoading: boolean;
}

// Mini Chart Component specifically for the dashboard cards
const MiniBarChart: React.FC<{ data: number[], colorClass: string }> = ({ data, colorClass }) => {
  const max = Math.max(...data, 1);
  
  return (
    <div className="flex items-end justify-between h-12 w-full gap-[2px] mt-4">
      {data.map((value, i) => (
        <div 
          key={i} 
          className={`w-full rounded-full opacity-80 ${value > 0 ? colorClass : 'bg-neutral-800/50'}`}
          style={{ 
            height: `${Math.max((value / max) * 100, 10)}%`, // Minimum height for visibility
            transition: 'height 0.5s ease-in-out'
          }} 
        />
      ))}
    </div>
  );
};

export const DashboardView: React.FC<DashboardViewProps> = ({ data, onNavigate, onRequestInsight, insightLoading }) => {
  
  // --- CALCULATE PERFORMANCE SCORE (0-100) ---
  const stepScore = Math.min(data.fitness.steps / data.fitness.stepsGoal, 1);
  const calScore = Math.min(data.fitness.calories / data.fitness.caloriesGoal, 1);
  const sleepScore = Math.min(data.fitness.sleepHours / data.fitness.sleepGoal, 1);
  
  // Weighted average: Sleep is foundation (40%), Steps (30%), Calories (30%)
  const rawScore = (sleepScore * 0.4) + (stepScore * 0.3) + (calScore * 0.3);
  const performancePct = Math.round(rawScore * 100);

  // --- DETERMINE BIO-STATE ---
  let bioState = "Balanced";
  let bioStateColor = "text-blue-400";
  let bioGradient = { start: "#3b82f6", end: "#8b5cf6" }; // Blue -> Purple
  let BioIcon = Activity;

  if (data.fitness.hrv < 45) {
      bioState = "High Stress";
      bioStateColor = "text-orange-500";
      bioGradient = { start: "#f97316", end: "#ef4444" }; // Orange -> Red
      BioIcon = Zap;
  } else if (data.fitness.sleepHours < 6) {
      bioState = "Recovery Mode";
      bioStateColor = "text-yellow-400";
      bioGradient = { start: "#eab308", end: "#f59e0b" }; // Yellow -> Amber
      BioIcon = Battery;
  } else if (performancePct > 80 && data.fitness.hrv > 55) {
      bioState = "Peak Flow";
      bioStateColor = "text-emerald-400";
      bioGradient = { start: "#10b981", end: "#34d399" }; // Emerald -> Teal
      BioIcon = Zap;
  }

  // Date formatting: "SATURDAY, 6 DEC"
  const today = new Date();
  const dateString = today.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' }).toUpperCase();

  return (
    <div className="space-y-6 animate-in fade-in duration-700 pb-10">
      {/* Header - Personalized */}
      <header className="flex justify-between items-start pt-2">
        <div>
          <div className="text-xs font-bold text-neutral-500 tracking-widest mb-0.5 font-mono">{dateString}</div>
          <h1 className="text-4xl font-bold text-white tracking-tight">{data.user.name}</h1>
        </div>
        
        {/* User Avatar / Profile */}
        <div className="w-9 h-9 rounded-full bg-neutral-800 border border-neutral-700 overflow-hidden ring-2 ring-black">
             <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-neutral-700 to-neutral-600 text-xs font-bold text-white">
                {data.user.name.charAt(0)}
             </div>
        </div>
      </header>

      {/* Hero: Overall Performance & Consciousness State */}
      <Card className="bg-core-card relative overflow-visible border-none shadow-2xl shadow-black/50">
        <div className="flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <div className="text-lg font-semibold text-white">Overall Performance</div>
                <div className={`px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-wider ${bioStateColor}`}>
                    {bioState}
                </div>
            </div>
            
            <div className="flex flex-row items-center justify-between">
                 <div className="relative">
                     {/* Glow effect behind the ring */}
                     <div className="absolute inset-0 bg-current opacity-20 blur-xl rounded-full" style={{ color: bioGradient.start }}></div>
                     <ProgressRing 
                        radius={70} 
                        stroke={12} 
                        progress={performancePct} 
                        gradientStart={bioGradient.start}
                        gradientEnd={bioGradient.end}
                        icon={<BioIcon className={`w-8 h-8 ${bioStateColor}`} />}
                     />
                 </div>
                 
                 <div className="flex-1 ml-8 flex flex-col justify-center">
                    <div className="text-sm font-medium text-neutral-400 mb-1">System Efficiency</div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-bold font-mono text-white tracking-tighter">{performancePct}%</span>
                    </div>
                    <div className="mt-2 text-xs text-neutral-500 max-w-[140px] leading-relaxed">
                        Your biometrics indicate you are in a <span className={bioStateColor}>{bioState.toLowerCase()}</span> state.
                    </div>
                 </div>
            </div>
        </div>
      </Card>

      {/* Metrics Grid - Distinct "Data Block" Style */}
      <div className="grid grid-cols-2 gap-4">
        {/* Step Count Block */}
        <div className="relative bg-[#09090b] rounded-[22px] p-5 border-t-2 border-indigo-500/50 shadow-lg overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Activity size={40} className="text-indigo-500" />
           </div>
           <div className="flex flex-col h-full justify-between relative z-10">
               <div>
                   <span className="text-xs text-indigo-400 font-mono uppercase tracking-wider mb-1 block">Volume</span>
                   <span className="text-3xl font-bold text-white font-mono tracking-tight">{data.fitness.steps.toLocaleString()}</span>
               </div>
               
               <div className="mt-4">
                   <MiniBarChart data={data.fitness.hourlySteps || []} colorClass="bg-indigo-500" />
               </div>
           </div>
        </div>

        {/* Step Distance Block */}
        <div className="relative bg-[#09090b] rounded-[22px] p-5 border-t-2 border-cyan-500/50 shadow-lg overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Activity size={40} className="text-cyan-500" />
           </div>
           <div className="flex flex-col h-full justify-between relative z-10">
               <div>
                   <span className="text-xs text-cyan-400 font-mono uppercase tracking-wider mb-1 block">Range</span>
                   <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-white font-mono tracking-tight">{data.fitness.distance}</span>
                        <span className="text-sm text-neutral-500 font-mono">KM</span>
                   </div>
               </div>
               
               <div className="mt-4">
                   <MiniBarChart data={data.fitness.hourlyDistance || []} colorClass="bg-cyan-500" />
               </div>
           </div>
        </div>
      </div>

      {/* Insight / Daily Briefing */}
      <Card showArrow title="Daily Briefing" className="bg-neutral-900/40 border border-neutral-800/30 backdrop-blur-sm">
        <div className="flex items-start gap-4">
            <div className={`mt-1 p-2 rounded-lg ${insightLoading ? 'animate-pulse bg-neutral-800' : 'bg-neutral-800/50'}`}>
                <BrainCircuit size={18} className={insightLoading ? "text-neutral-500" : "text-white"} />
            </div>
            <div className="flex-1">
                {data.aiInsight ? (
                    <p className="text-sm text-gray-300 leading-relaxed font-mono text-xs md:text-sm">
                        {">"} {data.aiInsight}
                    </p>
                ) : (
                    <div className="space-y-2 py-1">
                        <div className="h-2 w-3/4 bg-neutral-800 rounded animate-pulse" />
                        <div className="h-2 w-1/2 bg-neutral-800 rounded animate-pulse" />
                        <button 
                            onClick={onRequestInsight}
                            className="text-xs text-core-primary font-mono mt-3 hover:text-white transition-colors flex items-center gap-2"
                        >
                            [RUN_SYSTEM_ANALYSIS]
                        </button>
                    </div>
                )}
            </div>
        </div>
      </Card>
      
      {/* Footer Info */}
      <div className="flex justify-between items-center px-2 pt-4 opacity-40">
        <span className="text-[10px] font-mono uppercase text-neutral-500">CoreSens OS v1.1</span>
        <span className="text-[10px] font-mono uppercase text-neutral-500">Sync: Just now</span>
      </div>

    </div>
  );
};