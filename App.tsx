import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { FitnessView } from './components/FitnessView';
import { DisciplineView } from './components/DisciplineView';
import { BreathView } from './components/BreathView';
import { MindsetView } from './components/MindsetView';
import { ViewState, AppData } from './types';
import { generateDailyInsight } from './services/geminiService';
import { api } from './services/api'; // The new Service Layer
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>(ViewState.DASHBOARD);
  const [insightLoading, setInsightLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  
  // Initial empty state
  const [data, setData] = useState<AppData>({
    user: { id: '', name: '' },
    fitness: { 
      date: '', steps: 0, stepsGoal: 10000, calories: 0, caloriesGoal: 500, 
      sleepHours: 0, sleepGoal: 8, hrv: 0, avgHr: 0, distance: 0 
    },
    computed: { 
      performanceScore: 0, bioState: 'Balanced', bioStateColor: '', bioGradient: { start: '#333', end: '#333' } 
    },
    tasks: [],
    habits: [],
    logs: [],
    lastSync: new Date(),
    isLoading: true
  });

  // Load Data on Boot
  useEffect(() => {
    const bootSystem = async () => {
      try {
        const dashboardData = await api.fetchDashboardData();
        setData(dashboardData);
      } catch (e) {
        console.error("System Boot Failed", e);
      } finally {
        setInitializing(false);
      }
    };
    bootSystem();
  }, []);

  // Actions
  const toggleTask = async (id: string) => {
    // Optimistic Update
    setData(prev => ({
        ...prev,
        tasks: prev.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    }));
    // API Call
    await api.toggleTask(id, false); // In real app, handle error revert
  };

  const toggleHabit = (id: string) => {
    setData(prev => ({
        ...prev,
        habits: prev.habits.map(h => h.id === id ? { ...h, completedToday: !h.completedToday, streak: h.completedToday ? h.streak : h.streak + 1 } : h)
    }));
  };

  const addLog = async (text: string) => {
    const newLog = await api.logJournal(text, 'neutral');
    setData(prev => ({
        ...prev,
        logs: [newLog, ...prev.logs]
    }));
  };

  const handleRequestInsight = async () => {
    setInsightLoading(true);
    const insight = await generateDailyInsight(data);
    setData(prev => ({ ...prev, aiInsight: insight }));
    setInsightLoading(false);
  };

  if (initializing) {
    return (
      <div className="h-screen w-screen bg-black flex flex-col items-center justify-center text-white space-y-4">
        <Loader2 className="animate-spin text-core-primary" size={48} />
        <div className="font-mono text-sm tracking-widest text-neutral-500">INITIALIZING CORESENS OS...</div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeView) {
      case ViewState.DASHBOARD:
        return (
            <DashboardView 
                data={data} 
                onNavigate={setActiveView} 
                onRequestInsight={handleRequestInsight}
                insightLoading={insightLoading}
            />
        );
      case ViewState.FITNESS:
        return <FitnessView data={data.fitness} />;
      case ViewState.DISCIPLINE:
        return (
            <DisciplineView 
                tasks={data.tasks} 
                habits={data.habits} 
                onToggleTask={toggleTask}
                onToggleHabit={toggleHabit}
            />
        );
      case ViewState.BREATH:
        return <BreathView />;
      case ViewState.MINDSET:
        return (
            <MindsetView 
                logs={data.logs} 
                onAddLog={addLog}
                hrv={data.fitness.hrv}
            />
        );
      case ViewState.INSIGHTS:
        return (
             <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
                 <h2 className="text-2xl font-bold">Deep Analysis Module</h2>
                 <p className="text-core-muted max-w-md">Detailed weekly breakdowns coming in next update.</p>
                 <button onClick={() => setActiveView(ViewState.DASHBOARD)} className="text-core-primary underline">Return to Dashboard</button>
             </div>
        );
      default:
        return <div>View not implemented</div>;
    }
  };

  return (
    <Layout activeView={activeView} onNavigate={setActiveView}>
      {renderContent()}
    </Layout>
  );
};

export default App;