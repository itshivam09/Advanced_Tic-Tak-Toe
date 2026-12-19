import React from 'react';

export default function HomeScreen({ playerName, onNavigate, streak }) {
  const menuItems = [
    {
      icon: '🤖',
      title: 'vs AI',
      desc: 'Challenge our AI opponents with unique personalities',
      action: () => onNavigate('ai-select'),
      badge: null,
    },
    {
      icon: '👥',
      title: 'Multiplayer',
      desc: 'Play with friends online or find random opponents',
      action: () => onNavigate('multiplayer'),
      badge: 'LIVE',
    },
    {
      icon: '📅',
      title: 'Daily Challenge',
      desc: 'New puzzles every day with rewards and rankings',
      action: () => onNavigate('daily'),
      badge: 'NEW',
    },
    {
      icon: '🏆',
      title: 'Leaderboard',
      desc: 'See where you rank among global players',
      action: () => onNavigate('leaderboard'),
      badge: null,
    },
    {
      icon: '⚙️',
      title: 'Settings',
      desc: 'Customize your game experience',
      action: () => onNavigate('settings'),
      badge: null,
    },
    {
      icon: '❓',
      title: 'How to Play',
      desc: 'Learn the rules and strategies',
      action: () => onNavigate('howtoplay'),
      badge: null,
    },
  ];

  return (
    <div className="home page-enter">
      <div className="home-hero">
        <div className="hero-xo">
          <span className="hero-x">X</span>
          <span style={{ fontSize: '3rem', opacity: 0.3, fontFamily: 'Orbitron' }}>○</span>
          <span className="hero-o">O</span>
        </div>
        <h1 className="hero-title">Tic Tac Toe</h1>
        <p className="hero-subtitle">Think. Play. Win.</p>
        {playerName && (
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            👋 Hey, <strong style={{ color: 'var(--text-primary)' }}>{playerName}</strong>! Ready for a challenge?
          </p>
        )}
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg hero-btn-play" onClick={() => onNavigate('ai-select')}>
            ▶ Play Now
          </button>
          <button className="btn btn-secondary btn-lg" onClick={() => onNavigate('multiplayer')}>
            👥 Multiplayer
          </button>
        </div>
      </div>

      <div className="menu-grid">
        {menuItems.map((item, i) => (
          <div key={i} className="card menu-card" onClick={item.action}>
            <div className="menu-card-icon">{item.icon}</div>
            <div>
              <div className="menu-card-title">{item.title}</div>
              <div className="menu-card-desc">{item.desc}</div>
            </div>
            {item.badge && <div className="menu-card-badge">{item.badge}</div>}
          </div>
        ))}
      </div>

      <div className="daily-banner" onClick={() => onNavigate('daily')}>
        <div className="daily-banner-icon">📅</div>
        <div className="daily-banner-text">
          <h3>Daily Challenge</h3>
          <p>
            Complete today's puzzle and earn rewards!
            {streak > 0 && <span> 🔥 {streak} day streak!</span>}
          </p>
        </div>
        <div className="daily-banner-arrow">›</div>
      </div>
    </div>
  );
}
