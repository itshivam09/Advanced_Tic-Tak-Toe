import React, { useState, useEffect } from 'react';

export default function Board({ board, gridSize, winningLine, onCellClick, disabled, hintIndex }) {
  const [animatedCells, setAnimatedCells] = useState(new Set());
  const [prevBoard, setPrevBoard] = useState([...board]);

  useEffect(() => {
    // Detect new cells placed
    const newCells = new Set();
    board.forEach((val, idx) => {
      if (val !== null && prevBoard[idx] === null) newCells.add(idx);
    });
    if (newCells.size > 0) {
      setAnimatedCells(newCells);
      setTimeout(() => setAnimatedCells(new Set()), 400);
    }
    setPrevBoard([...board]);
  }, [board]);

  return (
    <div className={`board board-${gridSize}`}>
      {board.map((cell, idx) => {
        const isWinning = winningLine && winningLine.includes(idx);
        const isAnimated = animatedCells.has(idx);
        const isHint = hintIndex === idx;

        let cellClass = 'cell';
        if (cell === 'X') cellClass += ' cell-x taken';
        else if (cell === 'O') cellClass += ' cell-o taken';
        if (isWinning) cellClass += ' winning';
        if (isAnimated) cellClass += ' cell-enter';
        if (!cell && !disabled) cellClass += ' ';
        if (disabled && !cell) cellClass += ' disabled';

        return (
          <div
            key={idx}
            className={cellClass}
            onClick={() => !disabled && !cell && onCellClick(idx)}
            style={isHint ? {
              boxShadow: '0 0 20px rgba(245, 158, 11, 0.6)',
              borderColor: '#f59e0b',
              background: 'rgba(245, 158, 11, 0.1)',
            } : {}}
          >
            {cell && (
              <span style={{
                display: 'inline-block',
                animation: isAnimated ? 'cellPop 0.25s cubic-bezier(0.34,1.56,0.64,1)' : 'none',
              }}>
                {cell}
              </span>
            )}
            {isHint && !cell && (
              <span style={{ opacity: 0.3, fontSize: '0.8em' }}>💡</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
