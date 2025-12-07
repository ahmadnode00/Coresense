import React from 'react';
import { 
  Activity, 
  Brain, 
  CheckCircle2, 
  Wind, 
  LayoutDashboard, 
  Settings, 
  Sparkles,
  Target,
  Flame,
  Moon,
  Heart
} from 'lucide-react';
import { ViewState } from './types';

export const NAV_ITEMS = [
  { id: ViewState.DASHBOARD, label: 'Summary', icon: <LayoutDashboard size={20} /> },
  { id: ViewState.FITNESS, label: 'Fitness', icon: <Activity size={20} /> },
  { id: ViewState.DISCIPLINE, label: 'Discipline', icon: <Target size={20} /> },
  { id: ViewState.BREATH, label: 'Regulation', icon: <Wind size={20} /> },
  { id: ViewState.MINDSET, label: 'Mindset', icon: <Brain size={20} /> },
  { id: ViewState.INSIGHTS, label: 'AI Coach', icon: <Sparkles size={20} /> },
];

export const MOCK_DATA = {
  fitness: {
    steps: 8300,
    stepsGoal: 10000,
    calories: 304,
    caloriesGoal: 120, // Based on screenshot "304/120 KCAL" (maybe active vs total? or just surpassed goal)
    sleepHours: 6.5,
    sleepGoal: 8,
    hrv: 42,
    avgHr: 68,
    distance: 6.84, // KM
    // Mock hourly data for the chart (00:00 to 23:00)
    hourlySteps: [0, 0, 0, 0, 0, 0, 200, 800, 1200, 450, 300, 1500, 800, 400, 200, 600, 1100, 850, 0, 0, 0, 0, 0, 0],
    hourlyDistance: [0, 0, 0, 0, 0, 0, 0.2, 0.6, 1.1, 0.3, 0.2, 1.4, 0.7, 0.3, 0.1, 0.5, 0.9, 0.54, 0, 0, 0, 0, 0, 0],
  },
  tasks: [
    { id: '1', title: 'Deep Work: Coding Session', completed: true, category: 'work' },
    { id: '2', title: 'Team Sync', completed: true, category: 'work' },
    { id: '3', title: 'Read 20 pages', completed: false, category: 'personal' },
    { id: '4', title: 'Zone 2 Cardio (45m)', completed: false, category: 'fitness' },
    { id: '5', title: 'Review Weekly Goals', completed: false, category: 'work' },
  ],
  habits: [
    { id: 'h1', name: 'Morning Sunlight', streak: 12, completedToday: true },
    { id: 'h2', name: 'No Phone > 9PM', streak: 4, completedToday: false },
    { id: 'h3', name: 'Creatine', streak: 45, completedToday: true },
  ],
  logs: [
    { 
      id: 'l1', 
      date: new Date().toISOString(), 
      mood: 'neutral', 
      notes: 'Felt a bit rushed in the morning. Need to fix the AM routine.',
      affirmation: 'I act with purpose, not urgency.'
    }
  ]
};