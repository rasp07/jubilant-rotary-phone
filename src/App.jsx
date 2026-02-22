import { useState, useEffect } from 'react';
import './App.css';
import Robot from './Robot';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import FontAdminPanel, { initializeFonts } from './components/FontAdminPanel';
import { isOnboardingComplete } from '../services/storage';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);

  useEffect(() => {
    // Apply saved font preferences before first paint
    initializeFonts();

    // Check if user has completed onboarding
    const onboardingDone = isOnboardingComplete();
    setShowOnboarding(!onboardingDone);
    console.log('[App] Onboarding complete:', onboardingDone);
  }, []);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  return (
    <div className="app">
      {showOnboarding ? (
        <Onboarding onComplete={handleOnboardingComplete} />
      ) : (
        <Dashboard />
      )}
      <Robot />
      <FontAdminPanel />
    </div>
  );
}

export default App;
