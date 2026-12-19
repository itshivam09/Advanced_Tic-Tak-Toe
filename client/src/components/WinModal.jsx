import React from 'react';

export default function WinModal({ result, playerName, aiName, onPlayAgain, onHome, onViewStats, scores }) {
  if (!result) return null;

  const isDraw = result.winner === 'draw';
  const playerWon = result.winner === 'X';
  const isWin = !isDraw;

  let title, subtitle, crown, titleClass;
  if (isDraw) {
    crown = '🤝';
    title = "It's a Draw!";
    subtitle = 'Great battle! Neither side could break through.';
    titleClass = 'draw';
  } else if (playerWon) {
    crown = '👑';
    title = 'You Win!';
    subtitle = 'Brilliant play! You outsmarted the opponent!';
    titleClass = 'win-x';
  } else {
    crown = '🤖';
    title = `${aiName || 'Player O'} Wins!`;
    subtitle = "Don't give up — try again!";
    titleClass = 'win-o';
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-crown" style={{ animationName: isWin && !isDraw ? 'modalSlide' : '' }}>
          {crown}
        </div>
        <h2 className={`modal-title ${titleClass}`}>{title}</h2>
        <p className="modal-subtitle">{subtitle}</p>

        {scores && (
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', opacity: 0.6, marginBottom: '0.25rem' }}>
                {playerName || 'You'}
              </div>
              <div style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: '1.8rem',
                fontWeight: 900,
                color: 'var(--x-color)',
              }}>
                {scores.x}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', opacity: 0.4 }}>–</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', opacity: 0.6, marginBottom: '0.25rem' }}>
                {aiName || 'Opponent'}
              </div>
              <div style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: '1.8rem',
                fontWeight: 900,
                color: 'var(--o-color)',
              }}>
                {scores.o}
              </div>
            </div>
          </div>
        )}

        <div className="modal-actions">
          <button className="btn btn-primary" onClick={onPlayAgain}>▶ Play Again</button>
          {onViewStats && (
            <button className="btn btn-secondary" onClick={onViewStats}>📊 Stats</button>
          )}
          <button className="btn btn-secondary" onClick={onHome}>🏠 Home</button>
        </div>
      </div>
    </div>
  );
}
