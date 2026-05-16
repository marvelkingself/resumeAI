import { View } from '../types';
import { Bell, Settings, User } from 'lucide-react';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
}

export default function Navbar({ currentView, setView }: NavbarProps) {
  return (
    <header className="w-full border-b border-outline-variant bg-surface relative z-40">
      <div className="flex justify-between items-center px-margin-desktop h-16 w-full mx-auto max-w-[1440px]">
        {/* Brand */}
        <div 
          onClick={() => setView('landing')}
          className="font-headline-md text-xl font-bold text-primary tracking-tight cursor-pointer"
        >
          CrispCV
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-lg h-full">
          <button 
            onClick={() => setView('landing')}
            className={`h-full flex items-center font-mono text-xs transition-colors duration-200 px-sm ${
              currentView === 'landing' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
            }`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setView('editor')}
            className={`h-full flex items-center font-mono text-xs transition-colors duration-200 px-sm ${
              currentView === 'editor' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
            }`}
          >
            Editor
          </button>
          <button 
            onClick={() => setView('reviewer')}
            className={`h-full flex items-center font-mono text-xs transition-colors duration-200 px-sm ${
              currentView === 'reviewer' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
            }`}
          >
            Reviewer Panel
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-md">
          <button aria-label="notifications" className="text-on-surface-variant hover:text-on-surface transition-colors p-1 rounded hover:bg-surface-container-low">
            <Bell className="w-5 h-5" />
          </button>
          <button aria-label="settings" className="text-on-surface-variant hover:text-on-surface transition-colors p-1 rounded hover:bg-surface-container-low">
            <Settings className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded bg-surface-container-high border border-outline-variant overflow-hidden flex items-center justify-center text-on-surface-variant cursor-pointer hover:border-primary transition-colors">
            <User className="w-5 h-5" />
          </div>
          {currentView !== 'editor' && (
            <button 
              onClick={() => setView('editor')}
              className="hidden lg:block bg-primary text-on-primary font-mono text-xs font-bold px-md py-sm rounded hover:bg-primary/90 transition-colors ml-sm"
            >
              Create Resume
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
