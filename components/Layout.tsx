import React from 'react';
import { NAV_ITEMS } from '../constants';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, onNavigate }) => {
  return (
    <div className="min-h-screen bg-core-bg text-core-text flex flex-col md:flex-row overflow-hidden font-sans selection:bg-core-primary/30">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-core-border p-6 h-screen sticky top-0 bg-core-bg/95 backdrop-blur z-50">
        <div className="mb-12 flex items-center gap-2 px-2">
          <div className="w-6 h-6 bg-core-text rounded-full" />
          <span className="text-xl font-bold tracking-tighter">CoreSens</span>
        </div>
        
        <nav className="space-y-1 flex-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium
                ${activeView === item.id 
                  ? 'bg-white text-black shadow-lg shadow-white/5' 
                  : 'text-gray-400 hover:text-white hover:bg-neutral-900'
                }
              `}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="text-xs text-neutral-600 px-4">
            v1.0.4 Alpha
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto overflow-x-hidden relative">
        <div className="max-w-5xl mx-auto p-6 md:p-12 pb-32 md:pb-12">
           {children}
        </div>
      </main>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-t border-white/10 p-4 z-50 flex justify-around">
        {NAV_ITEMS.slice(0, 5).map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`p-2 rounded-xl transition-colors ${activeView === item.id ? 'text-white bg-white/10' : 'text-neutral-500'}`}
            >
               {React.cloneElement(item.icon as React.ReactElement<any>, { size: 24 })}
            </button>
        ))}
      </nav>

    </div>
  );
};