import { View } from '../types';
import { LayoutDashboard, FileText, Terminal, Settings, Plus, BookOpen, HelpCircle } from 'lucide-react';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

export default function Sidebar({ currentView, setView }: SidebarProps) {
  const menuItems = [
    { id: 'landing', label: 'Home', icon: LayoutDashboard },
    { id: 'editor', label: 'My Resumes', icon: FileText },
    { id: 'reviewer', label: 'AI Analysis', icon: Terminal },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="hidden md:flex flex-col h-full w-[280px] bg-surface-container-low border-r border-outline-variant py-8 px-4 gap-2 shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-4 mb-10 px-2">
        <div className="w-10 h-10 rounded bg-primary-container flex items-center justify-center shrink-0">
          <Terminal className="w-6 h-6 text-on-primary-container" />
        </div>
        <div className="flex flex-col">
          <span className="font-headline-md text-sm font-bold text-primary">CrispCV</span>
          <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest">v2.4.0-stable</span>
        </div>
      </div>

      {/* User Profile Info (Simulating System Architect) */}
      <div className="flex items-center gap-4 p-4 mb-8 border border-outline-variant rounded-lg bg-surface-container-lowest">
        <div className="w-12 h-12 rounded-full bg-surface-variant overflow-hidden shrink-0 border border-outline relative">
          <img 
            alt="Engineer Profile" 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" 
          />
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="font-mono text-xs text-on-surface font-semibold truncate leading-none">System Architect</span>
          <span className="font-mono text-[10px] text-primary cursor-pointer hover:underline mt-1">Edit Profile</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-col gap-1 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={`flex items-center gap-4 px-4 py-2 rounded-lg transition-all duration-150 ${
                isActive 
                ? 'bg-primary-container text-on-primary-container font-bold' 
                : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'fill-on-primary-container' : ''}`} />
              <span className="font-mono text-sm tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* CTA */}
      <button 
        onClick={() => setView('ingestion')}
        className="w-full py-2 px-4 bg-primary text-on-primary rounded font-mono text-xs font-bold hover:opacity-90 transition-opacity mb-8 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(192,193,255,0.25)]"
      >
        <Plus className="w-4 h-4" />
        New Analysis
      </button>

      {/* Footer Links */}
      <div className="flex flex-col gap-1 border-t border-outline-variant pt-4">
        <a className="flex items-center gap-4 px-4 py-2 text-on-surface-variant hover:text-on-surface transition-colors" href="#">
          <BookOpen className="w-4 h-4" />
          <span className="font-mono text-[11px]">Documentation</span>
        </a>
        <a className="flex items-center gap-4 px-4 py-2 text-on-surface-variant hover:text-on-surface transition-colors" href="#">
          <HelpCircle className="w-4 h-4" />
          <span className="font-mono text-[11px]">Support</span>
        </a>
      </div>
    </nav>
  );
}
