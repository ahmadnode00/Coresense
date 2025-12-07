export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  FITNESS = 'FITNESS',
  DISCIPLINE = 'DISCIPLINE',
  BREATH = 'BREATH',
  MINDSET = 'MINDSET',
  INSIGHTS = 'INSIGHTS',
  SETTINGS = 'SETTINGS'
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: 'work' | 'fitness' | 'personal';
}

export interface Habit {
  id: string;
  name: string;
  streak: number;
  completedToday: boolean;
}

export interface FitnessMetrics {
  steps: number;
  stepsGoal: number;
  calories: number;
  caloriesGoal: number;
  sleepHours: number;
  sleepGoal: number;
  hrv: number; // Heart Rate Variability in ms
  avgHr: number;
  distance: number; // in KM
  hourlySteps?: number[];
  hourlyDistance?: number[];
}

export interface DailyLog {
  id: string;
  date: string;
  mood: 'great' | 'good' | 'neutral' | 'stress' | 'bad';
  notes: string;
  affirmation: string;
}

export interface AppData {
  user: {
    name: string;
  };
  fitness: FitnessMetrics;
  tasks: Task[];
  habits: Habit[];
  logs: DailyLog[];
  aiInsight?: string;
  lastSync: Date;
}