import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { FitnessView } from './components/FitnessView';
import { DisciplineView } from './components/DisciplineView';
import { BreathView } from './components/BreathView';
import { MindsetView } from './components/MindsetView';
import { ViewState, AppData, Task, DailyLog } from './types';
import { MOCK_DATA } from './constants';
import { generateDailyInsight } from './services/geminiService';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>(ViewState.DASHBOARD);
  const [data, setData] = useState<AppData>({
    user: { name: 'Alex' },
    fitness: MOCK_DATA.fitness,
    tasks: MOCK_DATA.tasks as Task[],
    habits: MOCK_DATA.habits,
    logs: MOCK_DATA.logs as DailyLog[],
    lastSync: new Date()
  });
  const [insightLoading, setInsightLoading] = useState(false);

  // Toggle Task Completion
  const toggleTask = (id: string) => {
    setData(prev => ({
        ...prev,
        tasks: prev.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    }));
  };

  // Toggle Habit
  const toggleHabit = (id: string) => {
    setData(prev => ({
        ...prev,
        habits: prev.habits.map(h => h.id === id ? { ...h, completedToday: !h.completedToday, streak: h.completedToday ? h.streak : h.streak + 1 } : h)
    }));
  };

  // Add Log
  const addLog = (text: string) => {
    setData(prev => ({
        ...prev,
        logs: [{ 
            id: Date.now().toString(), 
            date: new Date().toISOString(), 
            mood: 'neutral', 
            notes: text, 
            affirmation: '' 
        }, ...prev.logs]
    }));
  };

  // AI Integration
  const handleRequestInsight = async () => {
    setInsightLoading(true);
    const insight = await generateDailyInsight(data);
    setData(prev => ({ ...prev, aiInsight: insight }));
    setInsightLoading(false);
  };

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
                 <p className="text-core-muted max-w-md">Detailed weekly breakdowns coming in next update. Use the Dashboard briefing for daily insights.</p>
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