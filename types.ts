export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  FITNESS = 'FITNESS',
  DISCIPLINE = 'DISCIPLINE',
  BREATH = 'BREATH',
  MINDSET = 'MINDSET',
  INSIGHTS = 'INSIGHTS',
  SETTINGS = 'SETTINGS'
}

export type BioState = 'Peak Flow' | 'Balanced' | 'Recovery Mode' | 'High Stress' | 'Fatigued';

export interface UserProfile {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: 'work' | 'fitness' | 'personal';
  createdAt: string;
}

export interface Habit {
  id: string;
  name: string;
  streak: number;
  completedToday: boolean;
}

export interface FitnessMetrics {
  date: string;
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

export interface ComputedState {
  performanceScore: number; // 0-100
  bioState: BioState;
  bioStateColor: string;
  bioGradient: { start: string; end: string };
}

export interface DailyLog {
  id: string;
  date: string;
  mood: 'great' | 'good' | 'neutral' | 'stress' | 'bad';
  notes: string;
  affirmation: string;
}

export interface AppData {
  user: UserProfile;
  fitness: FitnessMetrics;
  computed: ComputedState; // New field for server-side calculated logic
  tasks: Task[];
  habits: Habit[];
  logs: DailyLog[];
  aiInsight?: string;
  lastSync: Date;
  isLoading: boolean;
}