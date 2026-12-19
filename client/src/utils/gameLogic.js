// ============================================================
// GAME LOGIC UTILITIES
// ============================================================

export function checkWinner(board, gridSize, winLength) {
  const wl = winLength || (gridSize >= 5 ? 4 : 3);

  // Rows
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c <= gridSize - wl; c++) {
      const cell = board[r * gridSize + c];
      if (!cell) continue;
      let win = true;
      for (let k = 1; k < wl; k++) {
        if (board[r * gridSize + c + k] !== cell) { win = false; break; }
      }
      if (win) return { winner: cell, line: Array.from({ length: wl }, (_, k) => r * gridSize + c + k) };
    }
  }

  // Columns
  for (let c = 0; c < gridSize; c++) {
    for (let r = 0; r <= gridSize - wl; r++) {
      const cell = board[r * gridSize + c];
      if (!cell) continue;
      let win = true;
      for (let k = 1; k < wl; k++) {
        if (board[(r + k) * gridSize + c] !== cell) { win = false; break; }
      }
      if (win) return { winner: cell, line: Array.from({ length: wl }, (_, k) => (r + k) * gridSize + c) };
    }
  }

  // Diagonal TL->BR
  for (let r = 0; r <= gridSize - wl; r++) {
    for (let c = 0; c <= gridSize - wl; c++) {
      const cell = board[r * gridSize + c];
      if (!cell) continue;
      let win = true;
      for (let k = 1; k < wl; k++) {
        if (board[(r + k) * gridSize + (c + k)] !== cell) { win = false; break; }
      }
      if (win) return { winner: cell, line: Array.from({ length: wl }, (_, k) => (r + k) * gridSize + (c + k)) };
    }
  }

  // Diagonal TR->BL
  for (let r = 0; r <= gridSize - wl; r++) {
    for (let c = wl - 1; c < gridSize; c++) {
      const cell = board[r * gridSize + c];
      if (!cell) continue;
      let win = true;
      for (let k = 1; k < wl; k++) {
        if (board[(r + k) * gridSize + (c - k)] !== cell) { win = false; break; }
      }
      if (win) return { winner: cell, line: Array.from({ length: wl }, (_, k) => (r + k) * gridSize + (c - k)) };
    }
  }

  if (board.every(c => c !== null)) return { winner: 'draw', line: [] };
  return null;
}

function getEmptyCells(board) {
  return board.map((v, i) => v === null ? i : -1).filter(i => i !== -1);
}

// Minimax with alpha-beta pruning (for small grids)
function minimax(board, gridSize, isMaximizing, aiSymbol, humanSymbol, depth, alpha, beta, maxDepth) {
  const wl = gridSize >= 5 ? 4 : 3;
  const result = checkWinner(board, gridSize, wl);
  if (result) {
    if (result.winner === aiSymbol) return 10 - depth;
    if (result.winner === humanSymbol) return depth - 10;
    return 0;
  }
  if (depth >= maxDepth) return 0;

  const empty = getEmptyCells(board);
  if (empty.length === 0) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (const idx of empty) {
      board[idx] = aiSymbol;
      best = Math.max(best, minimax(board, gridSize, false, aiSymbol, humanSymbol, depth + 1, alpha, beta, maxDepth));
      board[idx] = null;
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const idx of empty) {
      board[idx] = humanSymbol;
      best = Math.min(best, minimax(board, gridSize, true, aiSymbol, humanSymbol, depth + 1, alpha, beta, maxDepth));
      board[idx] = null;
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

// Score a position heuristically for larger boards
function scoreBoard(board, gridSize, aiSymbol, humanSymbol) {
  const wl = gridSize >= 5 ? 4 : 3;
  let score = 0;

  function scoreLine(cells) {
    const aiCount = cells.filter(c => c === aiSymbol).length;
    const humanCount = cells.filter(c => c === humanSymbol).length;
    const empty = cells.filter(c => c === null).length;

    if (humanCount > 0 && aiCount > 0) return 0;

    if (aiCount > 0) {
      if (aiCount === wl) return 1000;
      if (aiCount === wl - 1 && empty === 1) return 50;
      if (aiCount === wl - 2 && empty === 2) return 10;
      return aiCount;
    }
    if (humanCount > 0) {
      if (humanCount === wl) return -1000;
      if (humanCount === wl - 1 && empty === 1) return -80;
      if (humanCount === wl - 2 && empty === 2) return -20;
      return -humanCount;
    }
    return 0;
  }

  // Rows
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c <= gridSize - wl; c++) {
      score += scoreLine(Array.from({ length: wl }, (_, k) => board[r * gridSize + c + k]));
    }
  }
  // Cols
  for (let c = 0; c < gridSize; c++) {
    for (let r = 0; r <= gridSize - wl; r++) {
      score += scoreLine(Array.from({ length: wl }, (_, k) => board[(r + k) * gridSize + c]));
    }
  }
  // Diag TL->BR
  for (let r = 0; r <= gridSize - wl; r++) {
    for (let c = 0; c <= gridSize - wl; c++) {
      score += scoreLine(Array.from({ length: wl }, (_, k) => board[(r + k) * gridSize + (c + k)]));
    }
  }
  // Diag TR->BL
  for (let r = 0; r <= gridSize - wl; r++) {
    for (let c = wl - 1; c < gridSize; c++) {
      score += scoreLine(Array.from({ length: wl }, (_, k) => board[(r + k) * gridSize + (c - k)]));
    }
  }
  return score;
}

// ============================================================
// AI PERSONALITIES
// ============================================================

export const AI_PERSONALITIES = [
  {
    id: 'beginner',
    name: 'Rookie Bot',
    emoji: '🤖',
    color: '#10b981',
    bgColor: 'rgba(16,185,129,0.15)',
    borderColor: 'rgba(16,185,129,0.4)',
    description: 'Just learning the ropes. Stumbles often, easy to beat!',
    personality: 'Makes random moves most of the time with occasional accidental blocks.',
    diffLevel: 1,
    quote: "I'm still learning!",
  },
  {
    id: 'strategist',
    name: 'The Strategist',
    emoji: '🧠',
    color: '#6366f1',
    bgColor: 'rgba(99,102,241,0.15)',
    borderColor: 'rgba(99,102,241,0.4)',
    description: 'Tactical and focused. Will block your winning moves!',
    personality: 'Defensive player that blocks threats but misses optimal attacks.',
    diffLevel: 2,
    quote: 'I see your plan...',
  },
  {
    id: 'unpredictable',
    name: 'Chaos Monkey',
    emoji: '🎲',
    color: '#f59e0b',
    bgColor: 'rgba(245,158,11,0.15)',
    borderColor: 'rgba(245,158,11,0.4)',
    description: 'Wild and unpredictable. You never know what comes next!',
    personality: 'Mixes strategic moves with chaotic random choices.',
    diffLevel: 2,
    quote: 'Expect the unexpected! 🎲',
  },
  {
    id: 'impossible',
    name: 'The Oracle',
    emoji: '👁️',
    color: '#ec4899',
    bgColor: 'rgba(236,72,153,0.15)',
    borderColor: 'rgba(236,72,153,0.4)',
    description: 'Optimal play. Unbeatable on 3×3. Prepare to lose!',
    personality: 'Uses minimax algorithm for perfect play.',
    diffLevel: 4,
    quote: 'Your defeat is inevitable.',
  },
];

export function getAIMove(board, gridSize, aiSymbol, humanSymbol, personalityId) {
  const empty = getEmptyCells(board);
  if (empty.length === 0) return null;
  const wl = gridSize >= 5 ? 4 : 3;

  switch (personalityId) {
    case 'beginner': {
      // 75% random, 25% tries to win or block
      if (Math.random() < 0.75) return empty[Math.floor(Math.random() * empty.length)];
      return getStrategistMove(board, gridSize, aiSymbol, humanSymbol, 0.4);
    }
    case 'strategist': {
      return getStrategistMove(board, gridSize, aiSymbol, humanSymbol, 1.0);
    }
    case 'unpredictable': {
      if (Math.random() < 0.5) return getStrategistMove(board, gridSize, aiSymbol, humanSymbol, 1.0);
      // Pick a semi-random move weighted toward center
      const weighted = [...empty];
      const center = Math.floor(gridSize / 2) * gridSize + Math.floor(gridSize / 2);
      if (empty.includes(center) && Math.random() < 0.3) return center;
      return weighted[Math.floor(Math.random() * weighted.length)];
    }
    case 'impossible':
    default: {
      if (gridSize <= 4) {
        // Full minimax for small boards
        const maxDepth = gridSize === 3 ? 9 : 5;
        let bestScore = -Infinity;
        let bestMove = empty[0];
        const boardCopy = [...board];
        for (const idx of empty) {
          boardCopy[idx] = aiSymbol;
          const score = minimax(boardCopy, gridSize, false, aiSymbol, humanSymbol, 0, -Infinity, Infinity, maxDepth);
          boardCopy[idx] = null;
          if (score > bestScore) { bestScore = score; bestMove = idx; }
        }
        return bestMove;
      } else {
        // Heuristic for larger boards
        return getHeuristicMove(board, gridSize, aiSymbol, humanSymbol);
      }
    }
  }
}

function getStrategistMove(board, gridSize, aiSymbol, humanSymbol, aggression) {
  const empty = getEmptyCells(board);
  const wl = gridSize >= 5 ? 4 : 3;

  // Check if AI can win
  for (const idx of empty) {
    board[idx] = aiSymbol;
    if (checkWinner(board, gridSize, wl)) { board[idx] = null; return idx; }
    board[idx] = null;
  }

  // Block human win
  for (const idx of empty) {
    board[idx] = humanSymbol;
    if (checkWinner(board, gridSize, wl)) { board[idx] = null; return idx; }
    board[idx] = null;
  }

  if (Math.random() > aggression) {
    return empty[Math.floor(Math.random() * empty.length)];
  }

  // Take center
  const center = Math.floor(gridSize / 2) * gridSize + Math.floor(gridSize / 2);
  if (empty.includes(center)) return center;

  // Take corner
  const corners = [0, gridSize - 1, (gridSize - 1) * gridSize, gridSize * gridSize - 1];
  const emptyCorners = corners.filter(c => empty.includes(c));
  if (emptyCorners.length > 0) return emptyCorners[Math.floor(Math.random() * emptyCorners.length)];

  return empty[Math.floor(Math.random() * empty.length)];
}

function getHeuristicMove(board, gridSize, aiSymbol, humanSymbol) {
  const empty = getEmptyCells(board);
  const wl = gridSize >= 5 ? 4 : 3;

  // Win immediately
  for (const idx of empty) {
    board[idx] = aiSymbol;
    if (checkWinner(board, gridSize, wl)) { board[idx] = null; return idx; }
    board[idx] = null;
  }

  // Block
  for (const idx of empty) {
    board[idx] = humanSymbol;
    if (checkWinner(board, gridSize, wl)) { board[idx] = null; return idx; }
    board[idx] = null;
  }

  // Best heuristic
  let bestScore = -Infinity;
  let bestMove = empty[0];
  for (const idx of empty) {
    board[idx] = aiSymbol;
    const score = scoreBoard(board, gridSize, aiSymbol, humanSymbol);
    board[idx] = null;
    if (score > bestScore) { bestScore = score; bestMove = idx; }
  }
  return bestMove;
}

// Generate a hint for the human player
export function getHint(board, gridSize, humanSymbol, aiSymbol) {
  const empty = getEmptyCells(board);
  const wl = gridSize >= 5 ? 4 : 3;

  // Can win?
  for (const idx of empty) {
    board[idx] = humanSymbol;
    if (checkWinner(board, gridSize, wl)) { board[idx] = null; return { index: idx, reason: 'This move wins the game! 🏆' }; }
    board[idx] = null;
  }

  // Block AI win?
  for (const idx of empty) {
    board[idx] = aiSymbol;
    if (checkWinner(board, gridSize, wl)) { board[idx] = null; return { index: idx, reason: 'Block the AI from winning! 🛡️' }; }
    board[idx] = null;
  }

  // Best heuristic
  let bestScore = -Infinity;
  let bestMove = empty[0];
  for (const idx of empty) {
    board[idx] = humanSymbol;
    const score = scoreBoard(board, gridSize, humanSymbol, aiSymbol);
    board[idx] = null;
    if (score > bestScore) { bestScore = score; bestMove = idx; }
  }
  return { index: bestMove, reason: 'A strong strategic position. 🧠' };
}
