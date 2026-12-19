import React, { useState } from 'react';
import { AI_PERSONALITIES } from '../utils/gameLogic';

export default function AISelectScreen({ onSelect, onBack }) {
  const [selected, setSelected] = useState(null);
  const [gridSize, setGridSize] = useState(3);

  const handleStart = () => {
    if (!selected) return;
    onSelect({ personality: selected, gridSize });
  };

  return (
    <div className="ai-select-screen page-enter">
      <div style={{ width: '100%', maxWidth: '900px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
          <div>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Choose Your Opponent</h2>
            <p className="section-subtitle">Each AI has a unique personality and strategy</p>
          </div>
        </div>

        <div className="ai-grid">
          {AI_PERSONALITIES.map((ai) => (
            <div
              key={ai.id}
              className={`card ai-card ${selected?.id === ai.id ? 'selected' : ''}`}
              onClick={() => setSelected(ai)}
              style={{
                borderColor: selected?.id === ai.id ? ai.color : undefined,
                boxShadow: selected?.id === ai.id ? `0 0 25px ${ai.color}40` : undefined,
              }}
            >
              {selected?.id === ai.id && (
                <div style={{
                  position: 'absolute', top: '0.5rem', right: '0.5rem',
                  background: ai.color, color: 'white',
                  borderRadius: '50%', width: 22, height: 22,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700,
                }}>✓</div>
              )}
              <div className="ai-avatar" style={{ background: ai.bgColor, border: `2px solid ${ai.borderColor}` }}>
                <span style={{ fontSize: '2rem' }}>{ai.emoji}</span>
              </div>
              <div className="ai-name" style={{ color: ai.color }}>{ai.name}</div>
              <div className="ai-desc">{ai.description}</div>
              <div className="ai-difficulty">
                {[1,2,3,4].map(d => (
                  <div key={d} className={`diff-dot ${d <= ai.diffLevel ? 'filled' : ''}`}
                    style={{ background: d <= ai.diffLevel ? ai.color : undefined }} />
                ))}
              </div>
              <div style={{ fontSize: '0.75rem', fontStyle: 'italic', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                "{ai.quote}"
              </div>
            </div>
          ))}
        </div>

        {/* Grid Size */}
        <div className="card" style={{ marginTop: '1.5rem', maxWidth: '900px' }}>
          <div style={{ marginBottom: '0.75rem', fontWeight: 700 }}>🔲 Grid Size</div>
          <div className="grid-selector">
            {[3, 4, 5, 6].map(size => (
              <button
                key={size}
                className={`grid-btn ${gridSize === size ? 'active' : ''}`}
                onClick={() => setGridSize(size)}
              >
                {size}×{size}
                {size === 3 && ' (Classic)'}
                {size === 4 && ' (Pro)'}
                {size === 5 && ' (Expert)'}
                {size === 6 && ' (Master)'}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
            {gridSize >= 5 ? `Need ${4} in a row to win on a ${gridSize}×${gridSize} board` : `Need 3 in a row to win on a ${gridSize}×${gridSize} board`}
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
          <button
            className="btn btn-primary btn-lg"
            onClick={handleStart}
            disabled={!selected}
            style={{ minWidth: 200 }}
          >
            {selected ? `▶ Play vs ${selected.name}` : 'Select an Opponent'}
          </button>
        </div>
      </div>
    </div>
  );
}
