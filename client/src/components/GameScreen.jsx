import React, { useState, useEffect, useCallback, useRef } from 'react';
import Board from './Board';
import WinModal from './WinModal';
import Confetti from './Confetti';
import { checkWinner, getAIMove, getHint, AI_PERSONALITIES } from '../utils/gameLogic';

export default function GameScreen({ config, playerName, onBack, onShowToast, settings }) {
  const { personality, gridSize } = config;
  const winLength = gridSize >= 5 ? 4 : 3;

  const [board, setBoard] = useState(Array(gridSize * gridSize).fill(null));
  const [currentTurn, setCurrentTurn] = useState('X');
  const [result, setResult] = useState(null);
  const [scores, setScores] = useState({ x: 0, o: 0 });
  const [history, setHistory] = useState([]);
  const [hintData, setHintData] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const aiMoveTimeout = useRef(null);

  const ai = AI_PERSONALITIES.find(a => a.id === personality.id) || personality;

  // AI move
  useEffect(() => {
    if (currentTurn === 'O' && !result) {
      setAiThinking(true);
      const delay = 400 + Math.random() * 600;
      aiMoveTimeout.current = setTimeout(() => {
        setBoard(prev => {
          const boardCopy = [...prev];
          const move = getAIMove(boardCopy, gridSize, 'O', 'X', ai.id);
          if (move === null || move === undefined) return prev;
          boardCopy[move] = 'O';
          const res = checkWinner(boardCopy, gridSize, winLength);
          if (res) {
            setResult(res);
            if (res.winner === 'X') {
              setScores(s => ({ ...s, x: s.x + 1 }));
              setShowConfetti(true);
            } else if (res.winner === 'O') {
              setScores(s => ({ ...s, o: s.o + 1 }));
            }
          } else {
            setCurrentTurn('X');
          }
          setAiThinking(false);
          return boardCopy;
        });
      }, delay);
    }
    return () => clearTimeout(aiMoveTimeout.current);
  }, [currentTurn, result]);

  const handleCellClick = useCallback((idx) => {
    if (currentTurn !== 'X' || result || board[idx]) return;
    setShowHint(false);
    setHintData(null);

    setBoard(prev => {
      const newBoard = [...prev];
      newBoard[idx] = 'X';
      setHistory(h => [...h, prev]);
      const res = checkWinner(newBoard, gridSize, winLength);
      if (res) {
        setResult(res);
        if (res.winner === 'X') {
          setScores(s => ({ ...s, x: s.x + 1 }));
          setShowConfetti(true);
        } else if (res.winner === 'O') {
          setScores(s => ({ ...s, o: s.o + 1 }));
        }
      } else {
        setCurrentTurn('O');
      }
      return newBoard;
    });
  }, [currentTurn, result, board, gridSize, winLength]);

  const handleUndo = () => {
    if (history.length < 2) {
      onShowToast('Nothing to undo!');
      return;
    }
    clearTimeout(aiMoveTimeout.current);
    // Undo both player and AI move
    const prevBoard = history[history.length - 2];
    setBoard(prevBoard);
    setHistory(h => h.slice(0, -2));
    setCurrentTurn('X');
    setResult(null);
    setAiThinking(false);
    setShowHint(false);
  };

  const handleHint = () => {
    if (currentTurn !== 'X' || result) return;
    const hint = getHint([...board], gridSize, 'X', 'O');
    setHintData(hint);
    setShowHint(true);
    setTimeout(() => setShowHint(false), 3000);
  };

  const handleReset = () => {
    clearTimeout(aiMoveTimeout.current);
    setBoard(Array(gridSize * gridSize).fill(null));
    setCurrentTurn('X');
    setResult(null);
    setHistory([]);
    setHintData(null);
    setShowHint(false);
    setAiThinking(false);
    setShowConfetti(false);
  };

  const totalMoves = board.filter(Boolean).length;

  return (
    <div className="game-screen page-enter">
      <Confetti active={showConfetti} />

      {/* Header */}
      <div className="game-header">
        <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
        <div className="game-title">Classic Mode</div>
        <div className="grid-selector">
          {[3, 4, 5, 6].map(s => (
            <button
              key={s}
              className={`grid-btn ${gridSize === s ? 'active' : ''}`}
              onClick={() => window.dispatchEvent(new CustomEvent('changeGridSize', { detail: s }))}
            >
              {s}×{s}
            </button>
          ))}
        </div>
      </div>

      {/* Players bar */}
      <div className="players-bar">
        <div className={`player-info ${currentTurn === 'X' && !result ? 'active-x' : ''}`}>
          <div className="player-avatar player-avatar-x">👤</div>
          <div>
            <div className="player-name">{playerName || 'You'}</div>
            <div className="player-symbol symbol-x">X</div>
          </div>
          <div className="player-score symbol-x" style={{ marginLeft: 'auto' }}>{scores.x}</div>
        </div>

        <div className="vs-divider">VS</div>

        <div className={`player-info ${currentTurn === 'O' && !result ? 'active-o' : ''}`}>
          <div className="player-avatar player-avatar-o">
            <span style={{ fontSize: '1.3rem' }}>{ai.emoji}</span>
          </div>
          <div>
            <div className="player-name">{ai.name}</div>
            <div className="player-symbol symbol-o">O</div>
          </div>
          <div className="player-score symbol-o" style={{ marginLeft: 'auto' }}>{scores.o}</div>
        </div>
      </div>

      {/* Turn indicator */}
      {!result && (
        <div>
          {aiThinking ? (
            <div className="ai-thinking">
              <span>{ai.emoji}</span>
              <span>{ai.name} is thinking</span>
              <div className="thinking-dots">
                <span /><span /><span />
              </div>
            </div>
          ) : (
            <div className={`turn-indicator ${currentTurn === 'X' ? 'turn-x' : 'turn-o'}`}>
              <div className="turn-dot" />
              {currentTurn === 'X' ? `Your Turn (X)` : `${ai.name}'s Turn (O)`}
            </div>
          )}
        </div>
      )}

      {/* Board */}
      <div className="board-wrapper">
        <Board
          board={board}
          gridSize={gridSize}
          winningLine={result?.line}
          onCellClick={handleCellClick}
          disabled={currentTurn === 'O' || !!result || aiThinking}
          hintIndex={showHint && hintData ? hintData.index : null}
        />

        {showHint && hintData && (
          <div className="hint-tooltip">
            💡 {hintData.reason}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="game-actions">
        <button className="btn btn-secondary btn-sm" onClick={handleUndo} disabled={history.length < 2 || aiThinking}>
          ↩ Undo
        </button>
        <button className="btn btn-secondary btn-sm" onClick={handleHint} disabled={currentTurn === 'O' || !!result || aiThinking}>
          💡 Hint
        </button>
        <button className="btn btn-secondary btn-sm" onClick={handleReset}>
          ↺ Reset
        </button>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'flex', gap: '1.5rem',
        fontSize: '0.8rem', color: 'var(--text-muted)',
      }}>
        <span>Moves: {totalMoves}</span>
        <span>Grid: {gridSize}×{gridSize}</span>
        <span>Win: {winLength} in a row</span>
      </div>

      {/* Win modal */}
      {result && (
        <WinModal
          result={result}
          playerName={playerName}
          aiName={ai.name}
          onPlayAgain={handleReset}
          onHome={onBack}
          scores={scores}
        />
      )}
    </div>
  );
}
