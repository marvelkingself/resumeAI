import { View } from '../types';
import { LayoutDashboard, FileText, Terminal, Settings, Plus, BookOpen, HelpCircle } from 'lucide-react';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ currentView, setView, isOpen, onClose }: SidebarProps) {
  const menuItems = [
    { id: 'landing', label: 'Home', icon: LayoutDashboard },
    { id: 'editor', label: 'My Resumes', icon: FileText },
    { id: 'reviewer', label: 'AI Analysis', icon: Terminal },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-40 w-[280px] bg-surface-container border-r border-white/10 py-12 px-6 gap-2 shrink-0 
    transition-transform duration-300 transform md:relative md:translate-x-0
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm"
          onClick={onClose}
        ></div>
      )}
      
      <nav className={sidebarClasses}>
        {/* Brand */}
        <div className="flex items-center justify-between mb-20 px-2">
          <div className="text-xs tracking-[0.3em] uppercase font-semibold text-white/40">
            Crisp<span className="text-primary italic font-serif lowercase tracking-normal text-lg">CV</span>
          </div>
        </div>

      {/* Navigation Links */}
      <div className="flex flex-col gap-4 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={`flex items-center gap-4 transition-all duration-200 group ${
                isActive 
                ? 'text-white' 
                : 'text-white/40 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-white/20 group-hover:text-white/40'}`} />
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* CTA */}
      <div className="w-full aspect-square rounded-full border border-white/20 flex items-center justify-center p-1.5 mb-12">
        <div 
          onClick={() => setView('ingestion')}
          className="w-full h-full rounded-full border border-white/10 flex flex-col items-center justify-center text-[10px] uppercase tracking-[0.2em] text-white/60 hover:text-white cursor-pointer transition-colors"
        >
          <Plus className="w-4 h-4 mb-2" />
          Analyze
        </div>
      </div>

      {/* Footer Links */}
      <div className="flex flex-col gap-4 pt-8 border-t border-white/10">
        <a className="flex items-center gap-4 text-white/20 hover:text-white/40 transition-colors" href="#">
          <BookOpen className="w-4 h-4" />
          <span className="text-[9px] tracking-[0.2em] uppercase">Docs</span>
        </a>
        <a className="flex items-center gap-4 text-white/20 hover:text-white/40 transition-colors" href="#">
          <HelpCircle className="w-4 h-4" />
          <span className="text-[9px] tracking-[0.2em] uppercase">Support</span>
        </a>
      </div>
    </nav>
  </>
);
}
