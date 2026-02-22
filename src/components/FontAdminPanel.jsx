import { useState, useEffect } from 'react';
import './FontAdminPanel.css';

const SYSTEM_FONTS = [
  {
    label: 'System Default',
    value: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  { label: 'Arial', value: 'Arial, Helvetica, sans-serif' },
  { label: 'Verdana', value: 'Verdana, Geneva, Tahoma, sans-serif' },
  { label: 'Trebuchet MS', value: "'Trebuchet MS', Helvetica, sans-serif" },
  { label: 'Georgia', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Palatino', value: "'Palatino Linotype', Palatino, 'Book Antiqua', serif" },
  { label: 'Courier New', value: "'Courier New', Courier, monospace" },
];

const SPECIAL_FONTS = [
  { label: 'Dosis', value: "'Dosis', sans-serif", special: true },
];

const ALL_FONTS = [...SYSTEM_FONTS, ...SPECIAL_FONTS];

const SIZE_STEPS = [80, 85, 90, 95, 100, 105, 110, 115, 120];
const DEFAULT_DISPLAY = SYSTEM_FONTS[0].value;
const DEFAULT_BODY = SYSTEM_FONTS[0].value;
const DEFAULT_SCALE = 100;

function applyFonts(display, body) {
  document.documentElement.style.setProperty('--font-family-display', display);
  document.documentElement.style.setProperty('--font-family-body', body);
  document.documentElement.style.setProperty('--font-family', body);
}

function applyScale(scale) {
  document.documentElement.style.fontSize = scale + '%';
}

export function initializeFonts() {
  const display = localStorage.getItem('fontDisplay') || DEFAULT_DISPLAY;
  const body = localStorage.getItem('fontBody') || DEFAULT_BODY;
  const scale = parseInt(localStorage.getItem('fontScale') || DEFAULT_SCALE, 10);
  applyFonts(display, body);
  applyScale(scale);
}

function FontAdminPanel() {
  const [open, setOpen] = useState(false);
  const [displayFont, setDisplayFont] = useState(DEFAULT_DISPLAY);
  const [bodyFont, setBodyFont] = useState(DEFAULT_BODY);
  const [scale, setScale] = useState(DEFAULT_SCALE);

  useEffect(() => {
    const savedDisplay = localStorage.getItem('fontDisplay') || DEFAULT_DISPLAY;
    const savedBody = localStorage.getItem('fontBody') || DEFAULT_BODY;
    const savedScale = parseInt(localStorage.getItem('fontScale') || DEFAULT_SCALE, 10);
    setDisplayFont(savedDisplay);
    setBodyFont(savedBody);
    setScale(savedScale);
  }, []);

  const handleDisplayChange = (e) => {
    const val = e.target.value;
    setDisplayFont(val);
    localStorage.setItem('fontDisplay', val);
    applyFonts(val, bodyFont);
  };

  const handleBodyChange = (e) => {
    const val = e.target.value;
    setBodyFont(val);
    localStorage.setItem('fontBody', val);
    applyFonts(displayFont, val);
  };

  const handleScaleStep = (direction) => {
    const idx = SIZE_STEPS.indexOf(scale);
    const nextIdx = Math.max(0, Math.min(SIZE_STEPS.length - 1, idx + direction));
    const next = SIZE_STEPS[nextIdx];
    setScale(next);
    localStorage.setItem('fontScale', next);
    applyScale(next);
  };

  const handleReset = () => {
    setDisplayFont(DEFAULT_DISPLAY);
    setBodyFont(DEFAULT_BODY);
    setScale(DEFAULT_SCALE);
    localStorage.removeItem('fontDisplay');
    localStorage.removeItem('fontBody');
    localStorage.removeItem('fontScale');
    applyFonts(DEFAULT_DISPLAY, DEFAULT_BODY);
    applyScale(DEFAULT_SCALE);
  };

  const displayLabel = ALL_FONTS.find((f) => f.value === displayFont)?.label || 'Custom';
  const bodyLabel = ALL_FONTS.find((f) => f.value === bodyFont)?.label || 'Custom';
  const atMin = scale === SIZE_STEPS[0];
  const atMax = scale === SIZE_STEPS[SIZE_STEPS.length - 1];

  return (
    <>
      <button
        className={`font-admin-trigger${open ? ' active' : ''}`}
        onClick={() => setOpen((v) => !v)}
        title="Font settings"
        aria-label="Open font settings"
      >
        Aa
      </button>

      {open && (
        <div className="font-admin-panel">
          <h3>Font Settings</h3>

          {/* Size controls */}
          <div className="font-group">
            <div className="font-group-label">
              <span>Size</span>
              <span className="font-preview-tag">{scale}%</span>
            </div>
            <div className="size-controls">
              <button
                className="size-btn"
                onClick={() => handleScaleStep(-1)}
                disabled={atMin}
                aria-label="Decrease font size"
              >
                A
              </button>
              <div className="size-track">
                {SIZE_STEPS.map((s) => (
                  <div
                    key={s}
                    className={`size-pip${s === scale ? ' active' : ''}`}
                  />
                ))}
              </div>
              <button
                className="size-btn size-btn-large"
                onClick={() => handleScaleStep(1)}
                disabled={atMax}
                aria-label="Increase font size"
              >
                A
              </button>
            </div>
          </div>

          <div className="font-admin-divider" />

          {/* Display font */}
          <div className="font-group">
            <div className="font-group-label">
              <span>Display / Headings</span>
              <span className="font-preview-tag">{displayLabel}</span>
            </div>
            <select
              className="font-select"
              value={displayFont}
              onChange={handleDisplayChange}
              style={{ fontFamily: displayFont }}
            >
              <optgroup label="System Fonts">
                {SYSTEM_FONTS.map((f) => (
                  <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Google Fonts">
                {SPECIAL_FONTS.map((f) => (
                  <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Body font */}
          <div className="font-group">
            <div className="font-group-label">
              <span>Body / Paragraphs</span>
              <span className="font-preview-tag">{bodyLabel}</span>
            </div>
            <select
              className="font-select"
              value={bodyFont}
              onChange={handleBodyChange}
              style={{ fontFamily: bodyFont }}
            >
              <optgroup label="System Fonts">
                {SYSTEM_FONTS.map((f) => (
                  <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Google Fonts">
                {SPECIAL_FONTS.map((f) => (
                  <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="font-admin-divider" />

          {/* Live preview */}
          <div className="font-preview">
            <div className="preview-display" style={{ fontFamily: displayFont }}>
              Home Maintenance
            </div>
            <div className="preview-body" style={{ fontFamily: bodyFont }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          <button className="font-admin-reset" onClick={handleReset}>
            Reset to defaults
          </button>
        </div>
      )}
    </>
  );
}

export default FontAdminPanel;
