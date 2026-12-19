import React from 'react';

export default function Navbar({ theme, toggleTheme, playerName, onPlayerClick, currentPage }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'home' }))}>
        <span className="navbar-logo">✕ Tic Tac Toe ○</span>
      </div>
      <div className="navbar-actions">
        {playerName && (
          <div className="player-badge" onClick={onPlayerClick}>
            <div className="player-avatar-sm">👤</div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{playerName}</span>
          </div>
        )}
        <button className="theme-toggle" onClick={toggleTheme}>
          <span className="icon">{theme === 'dark' ? '☀️' : '🌙'}</span>
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </nav>
  );
}
