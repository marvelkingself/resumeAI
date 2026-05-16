import { View } from '../types';
import { Bell, Settings, User, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

export default function Navbar({ currentView, setView, isMobileMenuOpen, toggleMobileMenu }: NavbarProps) {
  return (
    <header className="w-full border-b border-white/10 bg-background relative z-50">
      <div className="flex justify-between items-center px-6 md:px-12 h-20 w-full mx-auto max-w-[1440px]">
        {/* Brand */}
        <div 
          onClick={() => setView('landing')}
          className="text-xs tracking-[0.3em] uppercase font-semibold text-white/40 cursor-pointer hover:text-white transition-colors flex items-center gap-2"
        >
          <button 
            className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              toggleMobileMenu();
            }}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span>Crisp<span className="text-primary italic font-serif lowercase tracking-normal text-lg">CV</span></span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-12 h-full">
          {[
            { id: 'landing', label: 'Dashboard' },
            { id: 'editor', label: 'Editor' },
            { id: 'reviewer', label: 'Reviewer' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={`h-full flex items-center text-[10px] tracking-[0.3em] uppercase transition-colors duration-200 border-b-2 ${
                currentView === item.id ? 'text-primary border-primary font-bold' : 'text-white/30 border-transparent hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#2a2a2a] to-[#4a4a4a] border border-white/20 hidden sm:block"></div>
             <button className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary hover:text-white transition-colors border border-primary/20 px-4 py-2 rounded-full hidden sm:block">
                Pro
             </button>
          </div>
        </div>
      </div>
    </header>
  );
}
