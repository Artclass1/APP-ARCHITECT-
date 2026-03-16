import { useState } from 'react';
import { Toaster } from 'sonner';
import LandingPage from './components/LandingPage';
import ArchitectureGenerator from './components/ArchitectureGenerator';

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');

  return (
    <>
      <Toaster theme="dark" position="bottom-right" />
      {view === 'landing' ? (
        <LandingPage onStart={() => setView('app')} />
      ) : (
        <ArchitectureGenerator onBack={() => setView('landing')} />
      )}
    </>
  );
}
