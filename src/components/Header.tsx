import React from 'react';
import { CheckSquare, Moon, Sun, Sparkles } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ darkMode, onToggleTheme }) => {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-icon-wrapper">
          <CheckSquare className="brand-icon" size={32} />
        </div>
        <div className="brand-text">
          <div className="brand-title-row">
            <h1 className="brand-title">TaskFlow</h1>
            <span className="brand-badge">
              <Sparkles size={12} />
              <span>v1.0</span>
            </span>
          </div>
          <p className="brand-description">Organize your tasks. Stay productive.</p>
        </div>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun size={20} className="theme-icon sun" /> : <Moon size={20} className="theme-icon moon" />}
          <span className="theme-text">{darkMode ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
};
