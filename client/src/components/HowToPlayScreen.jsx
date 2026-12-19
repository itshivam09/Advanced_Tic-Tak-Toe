import React from 'react';

export default function HowToPlayScreen({ onBack }) {
  const sections = [
    {
      title: '🎯 Basic Rules',
      content: [
        'Players take turns placing their symbol (X or O) on the grid.',
        'The first player to get the required number in a row wins.',
        '3×3 grid: get 3 in a row | 4×4: get 3 in a row | 5×5 & 6×6: get 4 in a row.',
        'If the board fills up with no winner, it\'s a draw.',
      ],
    },
    {
      title: '🤖 AI Opponents',
      content: [
        'Rookie Bot: Makes random moves. Great for beginners.',
        'The Strategist: Will block your winning moves but may miss attacks.',
        'Chaos Monkey: Unpredictable mix of strategic and random moves.',
        'The Oracle: Uses optimal strategy. Nearly impossible to beat on 3×3!',
      ],
    },
    {
      title: '📅 Daily Challenges',
      content: [
        'A new puzzle is generated every day.',
        'Each challenge has a target number of moves to solve it in.',
        'Earn XP based on how efficiently you solve it.',
        'Complete challenges daily to build your streak and climb rankings.',
      ],
    },
    {
      title: '🌐 Multiplayer',
      content: [
        'Create a private room and share the 6-character code with a friend.',
        'Use Quick Match to be paired with a random opponent.',
        'Request a rematch after any game.',
        'If your opponent disconnects, you win automatically.',
      ],
    },
    {
      title: '💡 Tips & Strategies',
      content: [
        'Control the center: The middle cell is the most valuable on 3×3.',
        'Create forks: Set up two ways to win simultaneously.',
        'Block corners: If your opponent takes a corner, take the opposite one.',
        'Use the Hint button (💡) when you\'re stuck — it shows the best move.',
        'Use Undo (↩) to take back your last move and try again.',
      ],
    },
  ];

  return (
    <div className="daily-screen page-enter">
      <div style={{ width: '100%', maxWidth: 700 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
          <h2 className="section-title" style={{ marginBottom: 0 }}>❓ How to Play</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {sections.map((section, i) => (
            <div key={i} className="card">
              <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.75rem' }}>{section.title}</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {section.content.map((item, j) => (
                  <li key={j} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent-purple)', marginTop: '0.1rem', flexShrink: 0 }}>▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
