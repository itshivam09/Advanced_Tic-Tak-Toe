import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeScreen from './components/HomeScreen';
import AISelectScreen from './components/AISelectScreen';
import GameScreen from './components/GameScreen';
import DailyScreen from './components/DailyScreen';
import MultiplayerScreen from './components/MultiplayerScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import SettingsScreen from './components/SettingsScreen';
import HowToPlayScreen from './components/HowToPlayScreen';
import Toast from './components/Toast';

export default function App() {
  const [page, setPage] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [playerName, setPlayerName] = useState('');
  const [gameConfig, setGameConfig] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [streak, setStreak] = useState(0);
  const [settings, setSettings] = useState({
    sound: true,
    vibration: true,
    animations: true,
    confetti: true,
  });

  // Load saved preferences
  useEffect(() => {
    const savedTheme = localStorage.getItem('ttt_theme');
    const savedName = localStorage.getItem('ttt_player_name');
    const savedSettings = localStorage.getItem('ttt_settings');
    if (savedTheme) setTheme(savedTheme);
    if (savedName) setPlayerName(savedName);
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ttt_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('ttt_settings', JSON.stringify(settings));
  }, [settings]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  const handleNavigate = (newPage, config = null) => {
    setPage(newPage);
    setGameConfig(config);
  };

  const handlePlayerClick = () => {
    const name = prompt('Enter your name:', playerName);
    if (name && name.trim()) {
      setPlayerName(name.trim());
      localStorage.setItem('ttt_player_name', name.trim());
      showToast(`Welcome, ${name.trim()}!`);
    }
  };

  const showToast = (message) => {
    setToastMessage(message);
  };

  const handleAISelect = (config) => {
    setGameConfig(config);
    setPage('game');
  };

  // Custom navigation event handler
  useEffect(() => {
    const handleCustomNav = (e) => handleNavigate(e.detail);
    window.addEventListener('navigate', handleCustomNav);
    return () => window.removeEventListener('navigate', handleCustomNav);
  }, []);

  // Initial name prompt
  useEffect(() => {
    if (!playerName) {
      setTimeout(() => {
        const name = prompt('Welcome to Tic Tac Toe!\n\nWhat\'s your name?', '');
        if (name && name.trim()) {
          setPlayerName(name.trim());
          localStorage.setItem('ttt_player_name', name.trim());
        }
      }, 500);
    }
  }, []);

  return (
    <div className="app-container">
      {/* Animated background orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        playerName={playerName}
        onPlayerClick={handlePlayerClick}
        currentPage={page}
      />

      {page === 'home' && (
        <HomeScreen
          playerName={playerName}
          onNavigate={handleNavigate}
          streak={streak}
        />
      )}

      {page === 'ai-select' && (
        <AISelectScreen
          onSelect={handleAISelect}
          onBack={() => handleNavigate('home')}
        />
      )}

      {page === 'game' && gameConfig && (
        <GameScreen
          config={gameConfig}
          playerName={playerName}
          onBack={() => handleNavigate('home')}
          onShowToast={showToast}
          settings={settings}
        />
      )}

      {page === 'daily' && (
        <DailyScreen
          playerName={playerName}
          onBack={() => handleNavigate('home')}
          onShowToast={showToast}
        />
      )}

      {page === 'multiplayer' && (
        <MultiplayerScreen
          playerName={playerName}
          onBack={() => handleNavigate('home')}
          onShowToast={showToast}
        />
      )}

      {page === 'leaderboard' && (
        <LeaderboardScreen
          playerName={playerName}
          onBack={() => handleNavigate('home')}
        />
      )}

      {page === 'settings' && (
        <SettingsScreen
          settings={settings}
          onChange={setSettings}
          theme={theme}
          toggleTheme={toggleTheme}
          playerName={playerName}
          onChangeName={handlePlayerClick}
          onBack={() => handleNavigate('home')}
        />
      )}

      {page === 'howtoplay' && (
        <HowToPlayScreen
          onBack={() => handleNavigate('home')}
        />
      )}

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}
