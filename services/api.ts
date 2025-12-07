import { AppData, ComputedState, FitnessMetrics, Task, Habit, DailyLog } from '../types';
import { MOCK_DATA } from '../constants';

// In production, this would import { supabase } from './supabaseClient'

/**
 * CORE LOGIC ENGINE
 * This calculates the "State of Consciousness" based on raw metrics.
 * In a real app, this runs on the backend or inside a useEffect after fetching HealthKit data.
 */
const calculateSystemState = (metrics: FitnessMetrics): ComputedState => {
  const stepScore = Math.min(metrics.steps / metrics.stepsGoal, 1);
  const calScore = Math.min(metrics.calories / metrics.caloriesGoal, 1);
  const sleepScore = Math.min(metrics.sleepHours / metrics.sleepGoal, 1);

  // Weighted Algo: Sleep (40%), Move (30%), Cal (30%)
  const rawScore = (sleepScore * 0.4) + (stepScore * 0.3) + (calScore * 0.3);
  const performancePct = Math.round(rawScore * 100);

  let bioState: any = "Balanced";
  let bioStateColor = "text-blue-400";
  let bioGradient = { start: "#3b82f6", end: "#8b5cf6" }; // Blue -> Purple

  if (metrics.hrv < 45) {
      bioState = "High Stress";
      bioStateColor = "text-orange-500";
      bioGradient = { start: "#f97316", end: "#ef4444" }; // Orange -> Red
  } else if (metrics.sleepHours < 6) {
      bioState = "Recovery Mode";
      bioStateColor = "text-yellow-400";
      bioGradient = { start: "#eab308", end: "#f59e0b" }; // Yellow -> Amber
  } else if (performancePct > 80 && metrics.hrv > 55) {
      bioState = "Peak Flow";
      bioStateColor = "text-emerald-400";
      bioGradient = { start: "#10b981", end: "#34d399" }; // Emerald -> Teal
  }

  return {
    performanceScore: performancePct,
    bioState,
    bioStateColor,
    bioGradient
  };
};

/**
 * API SERVICE
 * All data fetching goes through here.
 */
export const api = {
  
  // Simulate fetching all data from Database + HealthKit
  fetchDashboardData: async (): Promise<AppData> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // In production: 
    // const user = await supabase.auth.getUser();
    // const health = await HealthKit.getTodayMetrics();
    // const tasks = await supabase.from('tasks').select('*');

    const fitnessData: FitnessMetrics = {
      ...MOCK_DATA.fitness,
      date: new Date().toISOString()
    };
    const computed = calculateSystemState(fitnessData);

    return {
      user: { id: 'u1', name: 'Alex' },
      fitness: fitnessData,
      computed: computed,
      tasks: MOCK_DATA.tasks as Task[],
      habits: MOCK_DATA.habits,
      logs: MOCK_DATA.logs as DailyLog[],
      lastSync: new Date(),
      isLoading: false,
    };
  },

  toggleTask: async (taskId: string, currentStatus: boolean): Promise<boolean> => {
    // In production: await supabase.from('tasks').update({ completed: !currentStatus }).eq('id', taskId);
    return !currentStatus;
  },

  logJournal: async (text: string, mood: string): Promise<DailyLog> => {
    // In production: await supabase.from('logs').insert({ ... });
    return {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        mood: mood as any,
        notes: text,
        affirmation: ''
    };
  }
};