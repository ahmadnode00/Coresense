import React, { useState } from 'react';
import { Card } from './ui/Card';
import { DailyLog } from '../types';
import { generateAffirmation } from '../services/geminiService';
import { Loader2, Sparkles, Send } from 'lucide-react';

interface MindsetViewProps {
  logs: DailyLog[];
  onAddLog: (text: string) => void;
  hrv: number;
}

export const MindsetView: React.FC<MindsetViewProps> = ({ logs, onAddLog, hrv }) => {
  const [entry, setEntry] = useState('');
  const [generatedAffirmation, setGeneratedAffirmation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const text = await generateAffirmation('neutral', hrv); // Passing neutral as simple default mood for now
    setGeneratedAffirmation(text);
    setLoading(false);
  };

  const handleSubmit = () => {
    if (entry.trim()) {
      onAddLog(entry);
      setEntry('');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-white">Mindset Architecture</h2>
        <p className="text-core-muted">Reflection and identity building.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Evening Reflection" subtitle="Clear the cache">
          <textarea 
            className="w-full h-40 bg-black/40 border border-core-border rounded-lg p-4 text-sm text-gray-200 focus:outline-none focus:border-core-primary resize-none"
            placeholder="What challenged you today? What went well?"
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
          />
          <div className="mt-4 flex justify-end">
             <button 
                onClick={handleSubmit}
                disabled={!entry.trim()}
                className="bg-core-primary text-black font-semibold px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-blue-400 disabled:opacity-50"
             >
                <Send size={14} /> Log Entry
             </button>
          </div>
        </Card>

        <Card title="Adaptive Affirmation" subtitle="AI Generated based on bio-state">
           <div className="h-40 flex flex-col items-center justify-center text-center p-2">
              {loading ? (
                  <Loader2 className="animate-spin text-core-tertiary" size={32} />
              ) : (
                  <div className="text-xl md:text-2xl font-serif italic text-white/90">
                      "{generatedAffirmation || logs[0]?.affirmation || "I act with purpose, not urgency."}"
                  </div>
              )}
           </div>
           <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full mt-4 border border-core-border hover:bg-white/5 text-core-muted text-xs uppercase tracking-widest py-3 rounded transition-colors flex items-center justify-center gap-2"
           >
                <Sparkles size={14} /> Refresh
           </button>
        </Card>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4 text-white">Recent Logs</h3>
        <div className="space-y-4">
            {logs.map(log => (
                <div key={log.id} className="p-4 rounded-xl border border-core-border bg-neutral-900/30">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-core-muted">{new Date(log.date).toLocaleDateString()}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] uppercase">{log.mood}</span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{log.notes}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};