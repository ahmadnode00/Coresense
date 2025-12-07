import React from 'react';
import { Card } from './ui/Card';
import { Task, Habit } from '../types';
import { CheckCircle2, Circle, Flame } from 'lucide-react';

interface DisciplineViewProps {
  tasks: Task[];
  habits: Habit[];
  onToggleTask: (id: string) => void;
  onToggleHabit: (id: string) => void;
}

export const DisciplineView: React.FC<DisciplineViewProps> = ({ tasks, habits, onToggleTask, onToggleHabit }) => {
  const completionRate = Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) || 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white">Discipline Engine</h2>
          <p className="text-core-muted">Structure creates freedom.</p>
        </div>
        <div className="text-right">
           <span className="text-4xl font-bold text-core-secondary">{completionRate}%</span>
           <p className="text-xs text-core-muted uppercase">Consistency Index</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task List */}
        <Card title="Daily Directives" subtitle="Critical Tasks" className="h-full">
          <div className="space-y-3 mt-2">
            {tasks.map((task) => (
              <div 
                key={task.id}
                onClick={() => onToggleTask(task.id)}
                className={`
                  group flex items-center justify-between p-4 rounded-xl border border-transparent cursor-pointer transition-all
                  ${task.completed ? 'bg-green-950/20 border-green-900/30 opacity-60' : 'bg-slate-900/40 hover:bg-slate-800/60 border-slate-800'}
                `}
              >
                <div className="flex items-center gap-4">
                  <div className={`
                    w-5 h-5 rounded-full flex items-center justify-center border transition-colors
                    ${task.completed ? 'bg-green-500 border-green-500' : 'border-slate-500 group-hover:border-slate-300'}
                  `}>
                    {task.completed && <CheckCircle2 size={14} className="text-black" />}
                  </div>
                  <span className={`text-sm font-medium ${task.completed ? 'line-through text-core-muted' : 'text-gray-200'}`}>
                    {task.title}
                  </span>
                </div>
                <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded border
                  ${task.category === 'work' ? 'border-blue-900 text-blue-400 bg-blue-950/30' : 
                    task.category === 'fitness' ? 'border-green-900 text-green-400 bg-green-950/30' : 
                    'border-purple-900 text-purple-400 bg-purple-950/30'}
                `}>
                  {task.category}
                </span>
              </div>
            ))}
            
            {tasks.length === 0 && (
                <div className="text-center py-8 text-core-muted text-sm">No tasks remaining.</div>
            )}
          </div>
        </Card>

        {/* Habit Tracker */}
        <Card title="Non-Negotiables" subtitle="Habit Streaks" className="h-full">
            <div className="space-y-4 mt-2">
                {habits.map(habit => (
                    <div key={habit.id} className="flex items-center justify-between p-3 rounded-lg bg-neutral-900/50">
                        <div className="flex items-center gap-3">
                             <button 
                                onClick={() => onToggleHabit(habit.id)}
                                className={`p-2 rounded-lg transition-all ${habit.completedToday ? 'text-core-secondary bg-amber-950/30' : 'text-gray-600 hover:bg-gray-800'}`}
                             >
                                {habit.completedToday ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                             </button>
                             <div>
                                 <div className="font-medium text-gray-200">{habit.name}</div>
                                 <div className="text-xs text-gray-500">Daily Routine</div>
                             </div>
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-black border border-neutral-800">
                             <Flame size={14} className={habit.completedToday ? "text-orange-500" : "text-gray-600"} />
                             <span className="text-sm font-mono font-bold">{habit.streak}</span>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
      </div>
    </div>
  );
};