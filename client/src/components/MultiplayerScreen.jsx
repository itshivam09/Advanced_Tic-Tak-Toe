import React, { useState, useEffect, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';
import Board from './Board';
import WinModal from './WinModal';
import Confetti from './Confetti';
import { checkWinner } from '../utils/gameLogic';

let socket = null;

export default function MultiplayerScreen({ playerName, onBack, onShowToast }) {
  const [mode, setMode] = useState('menu'); // menu | create | join | waiting | game
  const [roomCode, setRoomCode] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [gridSize, setGridSize] = useState(3);
  const [room, setRoom] = useState(null);
  const [mySymbol, setMySymbol] = useState('X');
  const [result, setResult] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [rematchRequested, setRematchRequested] = useState(false);
  const [connected, setConnected] = useState(false);
  const [copied, setCopied] = useState(false);

  const name = playerName || `Player_${Math.floor(Math.random() * 1000)}`;

  useEffect(() => {
    const socketUrl = import.meta.env.VITE_API_URL || '/';
    socket = io(socketUrl, { transports: ['websocket', 'polling'] });

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.on('room_created', ({ roomCode: code, room: r }) => {
      setRoomCode(code);
      setRoom(r);
      setMySymbol('X');
      setMode('create');
    });

    socket.on('game_start', ({ room: r }) => {
      setRoom(r);
      const me = r.players.find(p => p.id === socket.id);
      setMySymbol(me?.symbol || 'X');
      setMode('game');
      setResult(null);
      setShowConfetti(false);
      setRematchRequested(false);
    });

    socket.on('game_update', ({ room: r, result: res }) => {
      setRoom(r);
      if (res) {
        setResult(res);
        if (res.winner !== 'draw') {
          const winner = r.players.find(p => p.symbol === res.winner);
          if (winner?.id === socket.id) setShowConfetti(true);
        }
      }
    });

    socket.on('waiting_for_opponent', () => {
      setMode('waiting');
    });

    socket.on('rematch_requested', ({ playerName: pn }) => {
      onShowToast(`${pn} wants a rematch!`);
    });

    socket.on('rematch_start', ({ room: r }) => {
      setRoom(r);
      const me = r.players.find(p => p.id === socket.id);
      setMySymbol(me?.symbol || 'X');
      setResult(null);
      setShowConfetti(false);
      setRematchRequested(false);
    });

    socket.on('opponent_disconnected', () => {
      onShowToast('Opponent disconnected!');
      setMode('menu');
      setRoom(null);
    });

    socket.on('error', ({ message }) => {
      onShowToast(`Error: ${message}`);
    });

    return () => {
      socket.disconnect();
      socket = null;
    };
  }, []);

  const createRoom = () => {
    socket.emit('create_room', { playerName: name, gridSize });
  };

  const joinRoom = () => {
    if (!joinCode.trim()) return;
    socket.emit('join_room', { roomCode: joinCode.trim(), playerName: name });
  };

  const findMatch = () => {
    socket.emit('find_match', { playerName: name, gridSize });
    setMode('waiting');
  };

  const cancelMatchmaking = () => {
    socket.emit('cancel_matchmaking');
    setMode('menu');
  };

  const handleCellClick = useCallback((idx) => {
    if (!room || !socket) return;
    const me = room.players.find(p => p.id === socket.id);
    if (!me || room.currentTurn !== me.symbol || result) return;
    socket.emit('make_move', { roomCode: room.id, index: idx, symbol: me.symbol });
  }, [room, result]);

  const handleRematch = () => {
    socket.emit('request_rematch', { roomCode: room.id });
    setRematchRequested(true);
    onShowToast('Rematch requested!');
  };

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const me = room?.players.find(p => p.id === socket?.id);
  const opponent = room?.players.find(p => p.id !== socket?.id);
  const myScore = me?.score || 0;
  const oppScore = opponent?.score || 0;
  const currentBoard = room?.board || [];
  const isMyTurn = room?.currentTurn === mySymbol;

  if (mode === 'game' && room) {
    return (
      <div className="game-screen page-enter">
        <Confetti active={showConfetti} />

        <div className="game-header">
          <button className="btn btn-secondary btn-sm" onClick={onBack}>← Leave</button>
          <div className="game-title">🌐 Online Multiplayer</div>
          <div style={{ fontSize: '0.75rem', color: connected ? 'var(--accent-green)' : '#ef4444', display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: connected ? 'var(--accent-green)' : '#ef4444' }} />
            {connected ? 'Connected' : 'Disconnected'}
          </div>
        </div>

        <div className="players-bar">
          <div className={`player-info ${isMyTurn && !result ? `active-${mySymbol.toLowerCase()}` : ''}`}>
            <div className={`player-avatar player-avatar-${mySymbol.toLowerCase()}`}>👤</div>
            <div>
              <div className="player-name">{name} (You)</div>
              <div className={`player-symbol symbol-${mySymbol.toLowerCase()}`}>{mySymbol}</div>
            </div>
            <div className={`player-score symbol-${mySymbol.toLowerCase()}`} style={{ marginLeft: 'auto' }}>{myScore}</div>
          </div>
          <div className="vs-divider">VS</div>
          <div className={`player-info ${!isMyTurn && !result ? `active-${mySymbol === 'X' ? 'o' : 'x'}` : ''}`}>
            <div className={`player-avatar player-avatar-${mySymbol === 'X' ? 'o' : 'x'}`}>👤</div>
            <div>
              <div className="player-name">{opponent?.name || 'Waiting...'}</div>
              <div className={`player-symbol symbol-${mySymbol === 'X' ? 'o' : 'x'}`}>{mySymbol === 'X' ? 'O' : 'X'}</div>
            </div>
            <div className={`player-score symbol-${mySymbol === 'X' ? 'o' : 'x'}`} style={{ marginLeft: 'auto' }}>{oppScore}</div>
          </div>
        </div>

        {!result && (
          <div className={`turn-indicator ${isMyTurn ? `turn-${mySymbol.toLowerCase()}` : `turn-${mySymbol === 'X' ? 'o' : 'x'}`}`}>
            <div className="turn-dot" />
            {isMyTurn ? 'Your Turn' : `${opponent?.name || 'Opponent'}'s Turn`}
          </div>
        )}

        <Board
          board={currentBoard}
          gridSize={room.gridSize}
          winningLine={result?.line}
          onCellClick={handleCellClick}
          disabled={!isMyTurn || !!result}
        />

        {/* Tip */}
        <div style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 10, padding: '0.6rem 1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: 400 }}>
          💡 Tip: Try to block your opponent and create a winning line!
        </div>

        {result && (
          <WinModal
            result={result}
            playerName={name}
            aiName={opponent?.name}
            onPlayAgain={handleRematch}
            onHome={() => { setMode('menu'); setRoom(null); setResult(null); }}
            scores={{ x: mySymbol === 'X' ? myScore : oppScore, o: mySymbol === 'O' ? myScore : oppScore }}
          />
        )}
      </div>
    );
  }

  if (mode === 'waiting') {
    return (
      <div className="multiplayer-screen page-enter">
        <div className="waiting-animation">
          <div className="spinner" />
          <h3 style={{ fontFamily: 'Orbitron', fontWeight: 700 }}>Finding opponent...</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Looking for a {gridSize}×{gridSize} match</p>
          <button className="btn btn-secondary" onClick={cancelMatchmaking}>Cancel</button>
        </div>
      </div>
    );
  }

  if (mode === 'create') {
    return (
      <div className="multiplayer-screen page-enter">
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setMode('menu')}>← Back</button>
            <h2 className="section-title" style={{ marginBottom: 0 }}>🔗 Private Room</h2>
          </div>

          <div className="card mp-card">
            <div className="mp-card-title">🎮 Share this code with your friend</div>
            <div className="room-code" onClick={copyRoomCode} title="Click to copy">
              {roomCode}
            </div>
            <button className="btn btn-secondary btn-sm" onClick={copyRoomCode}>
              {copied ? '✅ Copied!' : '📋 Copy Code'}
            </button>
            <div className="waiting-animation" style={{ padding: '1rem 0' }}>
              <div className="spinner" />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Waiting for opponent to join...</p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setMode('menu')}>Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="multiplayer-screen page-enter">
      <div style={{ width: '100%', maxWidth: 700 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
          <div>
            <h2 className="section-title" style={{ marginBottom: 0 }}>🌐 Online Multiplayer</h2>
            <p className="section-subtitle">Challenge friends or find random opponents</p>
          </div>
          <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: connected ? 'var(--accent-green)' : '#ef4444', display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: connected ? 'var(--accent-green)' : '#ef4444' }} />
            {connected ? 'Online' : 'Offline'}
          </div>
        </div>

        {/* Grid size */}
        <div className="card" style={{ marginBottom: '1rem' }}>
          <div style={{ marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>🔲 Grid Size</div>
          <div className="grid-selector">
            {[3, 4, 5, 6].map(s => (
              <button key={s} className={`grid-btn ${gridSize === s ? 'active' : ''}`} onClick={() => setGridSize(s)}>
                {s}×{s}
              </button>
            ))}
          </div>
        </div>

        <div className="mp-grid">
          {/* Random matchmaking */}
          <div className="card mp-card">
            <div className="mp-card-title">🎲 Quick Match</div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Get matched with a random opponent instantly.
            </p>
            <button className="btn btn-primary" onClick={findMatch}>
              🔍 Find Match
            </button>
          </div>

          {/* Create room */}
          <div className="card mp-card">
            <div className="mp-card-title">🔗 Create Room</div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Create a private room and share the code with a friend.
            </p>
            <button className="btn btn-primary" onClick={createRoom}>
              ➕ Create Room
            </button>
          </div>

          {/* Join room */}
          <div className="card mp-card" style={{ gridColumn: 'span 2' }}>
            <div className="mp-card-title">🚪 Join Room</div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Enter a room code to join your friend's game.
            </p>
            <div className="input-group">
              <input
                className="input"
                placeholder="Enter room code..."
                value={joinCode}
                onChange={e => setJoinCode(e.target.value.toUpperCase())}
                onKeyDown={e => e.key === 'Enter' && joinRoom()}
                maxLength={6}
                style={{ fontFamily: 'Orbitron', letterSpacing: '0.1em', textTransform: 'uppercase' }}
              />
              <button className="btn btn-primary" onClick={joinRoom}>
                Join
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
