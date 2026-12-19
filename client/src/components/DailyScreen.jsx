import React, { useState, useEffect, useCallback } from 'react';
import Board from './Board';
import WinModal from './WinModal';
import Confetti from './Confetti';
import { checkWinner } from '../utils/gameLogic';

export default function DailyScreen({ playerName, onBack, onShowToast }) {
  const [challenges, setChallenges] = useState([]);
  const [streak, setStreak] = useState(0);
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [board, setBoard] = useState([]);
  const [result, setResult] = useState(null);
  const [moveCount, setMoveCount] = useState(0);
  const [completed, setCompleted] = useState({});
  const [tab, setTab] = useState('challenges');
  const [rankings, setRankings] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || '';
    fetch(`${apiUrl}/api/daily-challenges`)
      .then(r => r.json())
      .then(data => setChallenges(data.challenges || []))
      .catch(() => {
        // Fallback challenges if server is unavailable
        setChallenges([
          {
            id: 'daily_1',
            title: 'Win in 2 Moves',
            description: 'You are X. Win this match in exactly 2 moves!',
            gridSize: 3,
            board: ['X', null, null, 'O', null, null, null, 'O', null],
            playerSymbol: 'X',
            aiSymbol: 'O',
            targetMoves: 2,
            reward: 100,
            hint: 'Look at the diagonal...',
          },
        ]);
      });

    fetch(`${apiUrl}/api/daily-rankings`)
      .then(r => r.json())
      .then(setRankings)
      .catch(() => {});

    if (playerName) {
      fetch(`${apiUrl}/api/streak`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerName }),
      })
        .then(r => r.json())
        .then(data => setStreak(data.count || 0))
        .catch(() => {});
    }

    const saved = localStorage.getItem('ttt_completed_challenges');
    if (saved) setCompleted(JSON.parse(saved));
  }, [playerName]);

  const startChallenge = (challenge) => {
    setActiveChallenge(challenge);
    setBoard([...challenge.board]);
    setResult(null);
    setMoveCount(0);
    setShowConfetti(false);
  };

  const handleCellClick = useCallback((idx) => {
    if (!activeChallenge || result || board[idx]) return;
    const newBoard = [...board];
    newBoard[idx] = activeChallenge.playerSymbol;
    const newMoveCount = moveCount + 1;
    setMoveCount(newMoveCount);

    const res = checkWinner(newBoard, activeChallenge.gridSize, 3);
    setBoard(newBoard);

    if (res) {
      if (res.winner === activeChallenge.playerSymbol) {
        const score = Math.max(0, activeChallenge.reward - (newMoveCount - activeChallenge.targetMoves) * 20);
        setResult({ ...res, score, success: true });
        setShowConfetti(true);
        const newCompleted = { ...completed, [activeChallenge.id]: { score, moves: newMoveCount } };
        setCompleted(newCompleted);
        localStorage.setItem('ttt_completed_challenges', JSON.stringify(newCompleted));

        if (playerName) {
          fetch(`${apiUrl}/api/daily-rankings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ playerName, score, challengeId: activeChallenge.id, moves: newMoveCount }),
          }).catch(() => {});
        }
        onShowToast(`🏆 Challenge Complete! +${score} XP`);
      } else {
        setResult({ ...res, success: false });
        onShowToast('AI wins this one — try again!');
      }
    } else if (newBoard.every(c => c !== null)) {
      setResult({ winner: 'draw', line: [], success: false });
    }
  }, [activeChallenge, result, board, moveCount, completed, playerName]);

  const resetChallenge = () => {
    if (activeChallenge) {
      setBoard([...activeChallenge.board]);
      setResult(null);
      setMoveCount(0);
      setShowConfetti(false);
    }
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  if (activeChallenge) {
    return (
      <div className="game-screen page-enter">
        <Confetti active={showConfetti} />

        <div className="game-header">
          <button className="btn btn-secondary btn-sm" onClick={() => setActiveChallenge(null)}>← Back</button>
          <div className="game-title">📅 {activeChallenge.title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--accent-yellow)' }}>
            🏅 {activeChallenge.reward} XP
          </div>
        </div>

        <div className="card" style={{ maxWidth: 500, width: '100%', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{activeChallenge.description}</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
            💡 Hint: {activeChallenge.hint}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <span>Target: {activeChallenge.targetMoves} moves</span>
          <span>Your moves: {moveCount}</span>
        </div>

        <Board
          board={board}
          gridSize={activeChallenge.gridSize}
          winningLine={result?.line}
          onCellClick={handleCellClick}
          disabled={!!result}
        />

        <div className="game-actions">
          <button className="btn btn-secondary btn-sm" onClick={resetChallenge}>↺ Reset</button>
        </div>

        {result && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-crown">{result.success ? '🏆' : '😞'}</div>
              <h2 className={`modal-title ${result.success ? 'win-x' : 'win-o'}`}>
                {result.success ? 'Challenge Complete!' : 'Try Again!'}
              </h2>
              {result.success && (
                <p style={{ color: 'var(--accent-yellow)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem' }}>
                  +{result.score} XP earned!
                </p>
              )}
              <p className="modal-subtitle">
                {result.success
                  ? `Completed in ${moveCount} moves (target: ${activeChallenge.targetMoves})`
                  : 'The board is full or opponent won. Try a different approach!'}
              </p>
              <div className="modal-actions">
                <button className="btn btn-primary" onClick={resetChallenge}>↺ Try Again</button>
                <button className="btn btn-secondary" onClick={() => setActiveChallenge(null)}>← Challenges</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="daily-screen page-enter">
      <div style={{ width: '100%', maxWidth: 700 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
          <div>
            <h2 className="section-title" style={{ marginBottom: 0 }}>📅 Daily Challenge</h2>
            <p className="section-subtitle">{today}</p>
          </div>
        </div>

        {/* Streak */}
        <div className="streak-banner">
          <div className="streak-count">🔥 {streak}</div>
          <div>
            <div style={{ fontWeight: 700 }}>Day Streak!</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {streak > 0 ? 'Keep it up! Complete today\'s challenge.' : 'Start your streak today!'}
            </div>
          </div>
          {streak >= 7 && (
            <div style={{ marginLeft: 'auto', background: 'linear-gradient(135deg,#f59e0b,#ef4444)', color: 'white', padding: '0.3rem 0.7rem', borderRadius: 8, fontSize: '0.75rem', fontWeight: 700 }}>
              🔥 On Fire!
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="challenge-tabs">
          <button className={`tab-btn ${tab === 'challenges' ? 'active' : ''}`} onClick={() => setTab('challenges')}>
            🎯 Challenges
          </button>
          <button className={`tab-btn ${tab === 'rankings' ? 'active' : ''}`} onClick={() => setTab('rankings')}>
            🏆 Rankings
          </button>
        </div>

        {tab === 'challenges' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {challenges.map((ch, i) => {
              const done = completed[ch.id];
              return (
                <div key={ch.id} className="card challenge-card" style={{ cursor: 'pointer' }}
                  onClick={() => startChallenge(ch)}>
                  <div className="challenge-header">
                    <div className="challenge-title">
                      {done ? '✅' : `#${i + 1}`} {ch.title}
                    </div>
                    <div className="challenge-reward">
                      🏅 {done ? done.score : ch.reward} XP
                      {done && <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}> (earned)</span>}
                    </div>
                  </div>
                  <div className="challenge-desc">{ch.description}</div>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span>Grid: {ch.gridSize}×{ch.gridSize}</span>
                    <span>Target: {ch.targetMoves} moves</span>
                    {done && <span style={{ color: 'var(--accent-green)' }}>Completed in {done.moves} moves</span>}
                  </div>
                  {done && (
                    <div className="challenge-progress">
                      <div className="challenge-progress-bar" style={{ width: `${Math.min(100, (done.score / ch.reward) * 100)}%` }} />
                    </div>
                  )}
                  <button className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                    {done ? '↺ Replay' : '▶ Start Challenge'}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rankings-table">
            <div style={{ marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Today's global rankings
            </div>
            {rankings.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                No rankings yet today. Be the first! 🏆
              </div>
            ) : (
              rankings.slice(0, 20).map((r, i) => (
                <div key={i} className="ranking-row">
                  <div className={`rank-num ${i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : ''}`}>
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                  </div>
                  <div className="rank-name">{r.playerName}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{r.moves} moves</div>
                  <div className="rank-score">{r.score} XP</div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
