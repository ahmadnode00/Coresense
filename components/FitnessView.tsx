import React from 'react';
import { Card } from './ui/Card';
import { FitnessMetrics } from '../types';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, LineChart, Line, YAxis } from 'recharts';
import { Flame, Activity, Moon, Footprints } from 'lucide-react';

interface FitnessViewProps {
  data: FitnessMetrics;
}

const WEEKLY_STEPS = [
  { day: 'M', steps: 6500 },
  { day: 'T', steps: 8200 },
  { day: 'W', steps: 10400 },
  { day: 'T', steps: 7800 },
  { day: 'F', steps: 9200 },
  { day: 'S', steps: 12500 },
  { day: 'S', steps: 8432 },
];

const HR_DATA = [
  { time: '6am', hr: 58 },
  { time: '9am', hr: 72 },
  { time: '12pm', hr: 68 },
  { time: '3pm', hr: 85 },
  { time: '6pm', hr: 110 }, // Workout
  { time: '9pm', hr: 62 },
];

export const FitnessView: React.FC<FitnessViewProps> = ({ data }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-white">Physical State</h2>
        <p className="text-core-muted">Biometric signals and activity tracking.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="flex flex-col items-center justify-center p-4">
          <Footprints className="text-core-primary mb-2" size={24} />
          <span className="text-2xl font-bold">{data.steps.toLocaleString()}</span>
          <span className="text-xs text-core-muted">Steps</span>
        </Card>
        <Card className="flex flex-col items-center justify-center p-4">
          <Flame className="text-orange-500 mb-2" size={24} />
          <span className="text-2xl font-bold">{data.calories}</span>
          <span className="text-xs text-core-muted">Kcal Burned</span>
        </Card>
        <Card className="flex flex-col items-center justify-center p-4">
           <Moon className="text-indigo-400 mb-2" size={24} />
          <span className="text-2xl font-bold">{data.sleepHours}h</span>
          <span className="text-xs text-core-muted">Sleep</span>
        </Card>
        <Card className="flex flex-col items-center justify-center p-4">
           <Activity className={data.hrv < 50 ? "text-red-400" : "text-green-400"} size={24} />
          <div className="text-2xl font-bold mt-2">{data.hrv}ms</div>
           <span className="text-xs text-core-muted">HRV (Stress)</span>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Activity Trend" subtitle="Steps over last 7 days">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_STEPS}>
                <XAxis dataKey="day" stroke="#525252" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0A0A0A', borderColor: '#333', color: '#fff' }}
                  cursor={{fill: '#1a1a1a'}}
                />
                <Bar dataKey="steps" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Heart Rate Zone" subtitle="Today's fluctuation">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={HR_DATA}>
                 <XAxis dataKey="time" stroke="#525252" fontSize={12} tickLine={false} axisLine={false} />
                 <YAxis stroke="#525252" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 10', 'dataMax + 10']} />
                 <Tooltip contentStyle={{ backgroundColor: '#0A0A0A', borderColor: '#333' }} />
                <Line type="monotone" dataKey="hr" stroke="#ec4899" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};