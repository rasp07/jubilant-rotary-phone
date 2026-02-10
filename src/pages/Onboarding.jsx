import { useState } from 'react';
import './Onboarding.css';
import content from '../../content/en.json';
import { setUserProfile, setOnboardingComplete } from '../../services/storage.js';
import { initializeTasksForUser } from '../../services/taskService.js';

function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    homeFeatures: {
      hasPool: false,
      hasFireplace: false,
      hasSeptic: false,
      hasAC: true,
      hasDeck: false
    },
    vehicleCount: 0,
    persona: 'balanced'
  });

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleFeatureToggle = (feature) => {
    setFormData({
      ...formData,
      homeFeatures: {
        ...formData.homeFeatures,
        [feature]: !formData.homeFeatures[feature]
      }
    });
  };

  const handleFinish = () => {
    // Save profile
    setUserProfile(formData);

    // Initialize tasks based on profile
    const tasks = initializeTasksForUser(formData);
    console.log(`[Onboarding] Initialized ${tasks.length} tasks for user`);

    // Mark onboarding complete
    setOnboardingComplete(true);

    // Navigate to dashboard
    onComplete();
  };

  return (
    <div className="onboarding">
      <div className="onboarding-container">
        <div className="onboarding-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <span className="progress-text">Step {step} of 4</span>
        </div>

        {step === 1 && (
          <div className="onboarding-step">
            <h1>{content.onboarding.step1Title}</h1>
            <div className="form-group">
              <label htmlFor="name">{content.onboarding.step1Name}</label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
              />
            </div>
            <button
              onClick={handleNext}
              disabled={!formData.name}
              className="btn-primary"
            >
              {content.actions.next}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="onboarding-step">
            <h1>{content.onboarding.step2Title}</h1>
            <div className="form-group">
              <label htmlFor="address">{content.onboarding.step2Address}</label>
              <input
                id="address"
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="123 Main St, City, State"
              />
            </div>

            <h3>{content.onboarding.step2Features}</h3>
            <div className="feature-list">
              {[
                { key: 'hasPool', label: content.onboarding.hasPool },
                { key: 'hasFireplace', label: content.onboarding.hasFireplace },
                { key: 'hasSeptic', label: content.onboarding.hasSeptic },
                { key: 'hasAC', label: content.onboarding.hasAC },
                { key: 'hasDeck', label: content.onboarding.hasDeck }
              ].map(({ key, label }) => (
                <label key={key} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.homeFeatures[key]}
                    onChange={() => handleFeatureToggle(key)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <div className="button-group">
              <button onClick={handleBack} className="btn-secondary">
                {content.actions.back}
              </button>
              <button onClick={handleNext} className="btn-primary">
                {content.actions.next}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="onboarding-step">
            <h1>{content.onboarding.step3Title}</h1>
            <div className="form-group">
              <label htmlFor="vehicles">{content.onboarding.step3Count}</label>
              <select
                id="vehicles"
                value={formData.vehicleCount}
                onChange={(e) => setFormData({ ...formData, vehicleCount: parseInt(e.target.value) })}
              >
                {[0, 1, 2, 3, 4].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            <div className="button-group">
              <button onClick={handleBack} className="btn-secondary">
                {content.actions.back}
              </button>
              <button onClick={handleNext} className="btn-primary">
                {content.actions.next}
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="onboarding-step">
            <h1>{content.onboarding.step4Title}</h1>
            <div className="persona-options">
              {[
                {
                  value: 'moneySaver',
                  title: content.onboarding.personaMoneySaver,
                  desc: content.onboarding.personaMoneySaverDesc
                },
                {
                  value: 'balanced',
                  title: content.onboarding.personaBalanced,
                  desc: content.onboarding.personaBalancedDesc
                },
                {
                  value: 'valueMaximizer',
                  title: content.onboarding.personaValueMaximizer,
                  desc: content.onboarding.personaValueMaximizerDesc
                }
              ].map(({ value, title, desc }) => (
                <label key={value} className="persona-card">
                  <input
                    type="radio"
                    name="persona"
                    value={value}
                    checked={formData.persona === value}
                    onChange={(e) => setFormData({ ...formData, persona: e.target.value })}
                  />
                  <div className="persona-content">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="button-group">
              <button onClick={handleBack} className="btn-secondary">
                {content.actions.back}
              </button>
              <button onClick={handleFinish} className="btn-primary">
                {content.actions.finish}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Onboarding;
