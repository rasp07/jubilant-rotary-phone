import { useState, useEffect } from 'react';
import './DashboardHeader.css';
import content from '../../content/en.json';
import { getUserProfile, setUserProfile } from '../../services/storage.js';
import { initializeTasksForUser } from '../../services/taskService.js';

function DashboardHeader({ taskCount, onPersonaChange }) {
  const [profile, setProfile] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const userProfile = getUserProfile();
    setProfile(userProfile);

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const handlePersonaChange = (e) => {
    const newPersona = e.target.value;
    const updatedProfile = { ...profile, persona: newPersona };

    // Save profile
    setUserProfile(updatedProfile);
    setProfile(updatedProfile);

    // Re-initialize tasks with new persona
    console.log('[DashboardHeader] Persona changed to:', newPersona);
    initializeTasksForUser(updatedProfile);

    // Notify parent to refresh dashboard
    if (onPersonaChange) {
      onPersonaChange();
    }
  };

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    console.log('[DashboardHeader] Theme changed to:', newTheme);
  };

  if (!profile) return null;

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h1>{content.dashboard.title}</h1>
        <p>{taskCount} active tasks</p>
      </div>

      <div className="header-right">
        <div className="control-group">
          <label htmlFor="persona-select">Persona:</label>
          <select
            id="persona-select"
            value={profile.persona}
            onChange={handlePersonaChange}
            className="select-control"
          >
            <option value="moneySaver">{content.onboarding.personaMoneySaver}</option>
            <option value="balanced">{content.onboarding.personaBalanced}</option>
            <option value="valueMaximizer">{content.onboarding.personaValueMaximizer}</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="theme-select">Theme:</label>
          <select
            id="theme-select"
            value={theme}
            onChange={handleThemeChange}
            className="select-control"
          >
            <option value="light">☀️ Light</option>
            <option value="dark">🌙 Dark</option>
            <option value="startrek">🖖 Star Trek</option>
            <option value="highviz">🔆 High Viz</option>
            <option value="medieval">⚔️ Medieval</option>
            <option value="cyberpunk">🤖 Cyberpunk</option>
            <option value="forest">🌲 Forest</option>
          </select>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
