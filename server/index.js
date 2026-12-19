const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// In-memory room storage
const rooms = new Map();
const waitingPlayers = new Map(); // gridSize -> socket queue

// Daily challenge store (resets each day)
const dailyChallenges = generateDailyChallenges();
const dailyRankings = new Map();
const userStreaks = new Map();

function generateDailyChallenges() {
  const today = new Date().toISOString().split('T')[0];
  return {
    date: today,
    challenges: [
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
      {
        id: 'daily_2',
        title: 'The Block Master',
        description: 'Block the AI from winning AND win yourself!',
        gridSize: 3,
        board: [null, 'O', null, null, 'O', null, 'X', null, null],
        playerSymbol: 'X',
        aiSymbol: 'O',
        targetMoves: 3,
        reward: 150,
        hint: 'Block the vertical threat first.',
      },
      {
        id: 'daily_3',
        title: '4x4 Domination',
        description: 'Win on the larger board in 3 moves!',
        gridSize: 4,
        board: Array(16).fill(null).map((_, i) => {
          if (i === 0) return 'X';
          if (i === 5) return 'O';
          if (i === 10) return 'O';
          return null;
        }),
        playerSymbol: 'X',
        aiSymbol: 'O',
        targetMoves: 3,
        reward: 200,
        hint: 'Create a fork strategy.',
      },
    ],
  };
}

function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

// Check winner for any grid size
function checkWinner(board, gridSize, winLength) {
  const wl = winLength || (gridSize >= 5 ? 4 : 3);

  // Check rows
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

  // Check columns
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

  // Check diagonal (top-left to bottom-right)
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

  // Check diagonal (top-right to bottom-left)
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

  // Check draw
  if (board.every((cell) => cell !== null)) {
    return { winner: 'draw', line: [] };
  }

  return null;
}

// API: Get daily challenges
app.get('/api/daily-challenges', (req, res) => {
  const today = getTodayString();
  if (dailyChallenges.date !== today) {
    Object.assign(dailyChallenges, generateDailyChallenges());
  }
  res.json(dailyChallenges);
});

// API: Submit daily challenge score
app.post('/api/daily-rankings', (req, res) => {
  const { playerName, score, challengeId, moves } = req.body;
  const today = getTodayString();
  if (!dailyRankings.has(today)) dailyRankings.set(today, []);
  const rankings = dailyRankings.get(today);
  const existing = rankings.findIndex((r) => r.playerName === playerName && r.challengeId === challengeId);
  const entry = { playerName, score, challengeId, moves, timestamp: Date.now() };
  if (existing >= 0) {
    if (score > rankings[existing].score) rankings[existing] = entry;
  } else {
    rankings.push(entry);
  }
  rankings.sort((a, b) => b.score - a.score);
  res.json({ success: true, rank: rankings.findIndex((r) => r.playerName === playerName && r.challengeId === challengeId) + 1 });
});

// API: Get daily rankings
app.get('/api/daily-rankings', (req, res) => {
  const today = getTodayString();
  res.json(dailyRankings.get(today) || []);
});

// API: Streak
app.post('/api/streak', (req, res) => {
  const { playerName } = req.body;
  const today = getTodayString();
  const streak = userStreaks.get(playerName) || { count: 0, lastDate: null };
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (streak.lastDate === today) {
    return res.json(streak);
  }
  if (streak.lastDate === yesterdayStr) {
    streak.count += 1;
  } else {
    streak.count = 1;
  }
  streak.lastDate = today;
  userStreaks.set(playerName, streak);
  res.json(streak);
});

// Socket.io multiplayer
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Create private room
  socket.on('create_room', ({ playerName, gridSize, symbol }) => {
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const room = {
      id: roomCode,
      players: [{ id: socket.id, name: playerName, symbol: symbol || 'X', score: 0 }],
      board: Array(gridSize * gridSize).fill(null),
      gridSize: gridSize || 3,
      currentTurn: 'X',
      status: 'waiting',
      createdAt: Date.now(),
    };
    rooms.set(roomCode, room);
    socket.join(roomCode);
    socket.emit('room_created', { roomCode, room });
  });

  // Join private room
  socket.on('join_room', ({ roomCode, playerName }) => {
    const room = rooms.get(roomCode.toUpperCase());
    if (!room) return socket.emit('error', { message: 'Room not found' });
    if (room.players.length >= 2) return socket.emit('error', { message: 'Room is full' });
    if (room.status !== 'waiting') return socket.emit('error', { message: 'Game already in progress' });

    const symbol = room.players[0].symbol === 'X' ? 'O' : 'X';
    room.players.push({ id: socket.id, name: playerName, symbol, score: 0 });
    room.status = 'playing';
    socket.join(roomCode.toUpperCase());

    io.to(roomCode.toUpperCase()).emit('game_start', { room });
  });

  // Random matchmaking
  socket.on('find_match', ({ playerName, gridSize }) => {
    const key = `${gridSize || 3}`;
    if (!waitingPlayers.has(key)) waitingPlayers.set(key, []);
    const queue = waitingPlayers.get(key);

    // Remove disconnected players
    const filtered = queue.filter((p) => io.sockets.sockets.has(p.id));
    waitingPlayers.set(key, filtered);

    if (filtered.length > 0) {
      const opponent = filtered.shift();
      const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      const room = {
        id: roomCode,
        players: [
          { id: opponent.id, name: opponent.name, symbol: 'X', score: 0 },
          { id: socket.id, name: playerName, symbol: 'O', score: 0 },
        ],
        board: Array((gridSize || 3) * (gridSize || 3)).fill(null),
        gridSize: gridSize || 3,
        currentTurn: 'X',
        status: 'playing',
        createdAt: Date.now(),
      };
      rooms.set(roomCode, room);
      socket.join(roomCode);
      const opponentSocket = io.sockets.sockets.get(opponent.id);
      if (opponentSocket) opponentSocket.join(roomCode);
      io.to(roomCode).emit('game_start', { room });
    } else {
      filtered.push({ id: socket.id, name: playerName });
      waitingPlayers.set(key, filtered);
      socket.emit('waiting_for_opponent');
    }
  });

  // Cancel matchmaking
  socket.on('cancel_matchmaking', () => {
    waitingPlayers.forEach((queue, key) => {
      waitingPlayers.set(key, queue.filter((p) => p.id !== socket.id));
    });
  });

  // Make a move
  socket.on('make_move', ({ roomCode, index, symbol }) => {
    const room = rooms.get(roomCode);
    if (!room) return;
    if (room.board[index] !== null) return;
    if (room.currentTurn !== symbol) return;

    const player = room.players.find((p) => p.id === socket.id);
    if (!player || player.symbol !== symbol) return;

    room.board[index] = symbol;
    const winLength = room.gridSize >= 5 ? 4 : 3;
    const result = checkWinner(room.board, room.gridSize, winLength);

    if (result) {
      room.status = 'finished';
      if (result.winner !== 'draw') {
        const winner = room.players.find((p) => p.symbol === result.winner);
        if (winner) winner.score += 1;
      }
      io.to(roomCode).emit('game_update', { room, result });
    } else {
      room.currentTurn = symbol === 'X' ? 'O' : 'X';
      io.to(roomCode).emit('game_update', { room, result: null });
    }
  });

  // Rematch
  socket.on('request_rematch', ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room) return;
    if (!room.rematchVotes) room.rematchVotes = new Set();
    room.rematchVotes.add(socket.id);

    if (room.rematchVotes.size >= 2) {
      room.board = Array(room.gridSize * room.gridSize).fill(null);
      room.currentTurn = 'X';
      room.status = 'playing';
      room.rematchVotes = new Set();
      // Swap symbols
      room.players = room.players.map((p) => ({ ...p, symbol: p.symbol === 'X' ? 'O' : 'X' }));
      io.to(roomCode).emit('rematch_start', { room });
    } else {
      socket.to(roomCode).emit('rematch_requested', { playerName: room.players.find((p) => p.id === socket.id)?.name });
    }
  });

  // Disconnect
  socket.on('disconnect', () => {
    // Notify rooms this player was in
    rooms.forEach((room, roomCode) => {
      const playerIndex = room.players.findIndex((p) => p.id === socket.id);
      if (playerIndex !== -1) {
        room.status = 'abandoned';
        socket.to(roomCode).emit('opponent_disconnected');
        // Clean up room after a delay
        setTimeout(() => rooms.delete(roomCode), 60000);
      }
    });

    // Remove from matchmaking queues
    waitingPlayers.forEach((queue, key) => {
      waitingPlayers.set(key, queue.filter((p) => p.id !== socket.id));
    });

    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`\n🚀 Tic Tac Toe Server running on http://localhost:${PORT}\n`);
});
