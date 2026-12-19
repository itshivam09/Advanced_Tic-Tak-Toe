import React, { useState, useEffect } from 'react';

const MOCK_GLOBAL = [
  { playerName: 'ProGamer', score: 1250, wins: 42, streak: 12 },
  { playerName: 'XxMasterXx', score: 1180, wins: 38, streak: 7 },
  { playerName: 'GameStar', score: 1120, wins: 35, streak: 5 },
  { playerName: 'NeonPlayer', score: 1050, wins: 31, streak: 9 },
  { playerName: 'TicTacPro', score: 990, wins: 28, streak: 3 },
  { playerName: 'StrategistX', score: 920, wins: 25, streak: 6 },
  { playerName: 'GridMaster', score: 860, wins: 22, streak: 4 },
  { playerName: 'WinnerBot', score: 800, wins: 20, streak: 2 },
];

export default function LeaderboardScreen({ playerName, onBack }) {
  const [rankings, setRankings] = useState([]);
  const [tab, setTab] = useState('global');

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || '';
    fetch(`${apiUrl}/api/daily-rankings`)
      .then(r => r.json())
      .then(data => setRankings(data || []))
      .catch(() => {});
  }, []);

  const displayList = tab === 'daily' ? rankings : MOCK_GLOBAL;

  return (
    <div className="daily-screen page-enter">
      <div style={{ width: '100%', maxWidth: 700 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
          <h2 className="section-title" style={{ marginBottom: 0 }}>🏆 Leaderboard</h2>
        </div>

        <div className="challenge-tabs">
          <button className={`tab-btn ${tab === 'global' ? 'active' : ''}`} onClick={() => setTab('global')}>
            🌍 Global
          </button>
          <button className={`tab-btn ${tab === 'daily' ? 'active' : ''}`} onClick={() => setTab('daily')}>
            📅 Daily
          </button>
        </div>

        <div className="rankings-table">
          {displayList.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
              No rankings yet. Be the first! 🏆
            </div>
          ) : (
            displayList.map((r, i) => (
              <div key={i} className="ranking-row" style={{
                borderColor: r.playerName === playerName ? 'var(--accent-purple)' : undefined,
              }}>
                <div className={`rank-num ${i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : ''}`}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                </div>
                <div className="player-avatar-sm" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                  👤
                </div>
                <div className="rank-name">
                  {r.playerName}
                  {r.playerName === playerName && <span style={{ marginLeft: 6, fontSize: '0.7rem', color: 'var(--accent-purple)' }}>(You)</span>}
                </div>
                {r.streak !== undefined && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-yellow)' }}>
                    🔥 {r.streak}
                  </div>
                )}
                {r.wins !== undefined && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {r.wins}W
                  </div>
                )}
                <div className="rank-score">{r.score}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
