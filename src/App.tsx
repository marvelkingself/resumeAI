import { useState } from 'react';
import { View, ResumeData } from './types';
import { INITIAL_RESUME_DATA } from './constants';
import LandingPage from './pages/LandingPage';
import EditorPage from './pages/EditorPage';
import IngestionPage from './pages/IngestionPage';
import ReviewerPage from './pages/ReviewerPage';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleViewChange = (newView: View) => {
    setView(newView);
    setIsMobileMenuOpen(false);
  };

  const renderContent = () => {
    switch (view) {
      case 'landing':
        return <LandingPage onStart={() => setView('ingestion')} />;
      case 'editor':
        return <EditorPage data={resumeData} onChange={setResumeData} />;
      case 'ingestion':
        return <IngestionPage onComplete={() => setView('editor')} />;
      case 'reviewer':
        return <ReviewerPage />;
      default:
        return <LandingPage onStart={() => setView('ingestion')} />;
    }
  };

  const showNavAndSidebar = view !== 'landing';

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      {showNavAndSidebar && (
        <Navbar 
          currentView={view} 
          setView={handleViewChange} 
          isMobileMenuOpen={isMobileMenuOpen}
          toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
      )}
      <div className="flex flex-1 overflow-hidden relative">
        {showNavAndSidebar && (
          <Sidebar 
            currentView={view} 
            setView={handleViewChange} 
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        )}
        <main className={`flex-1 overflow-hidden h-full ${!showNavAndSidebar ? 'w-full' : ''}`}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
