# 🎮 Tic Tac Toe Ultimate

**Think. Play. Win.**

A modern, feature-rich Tic Tac Toe game with AI opponents, daily challenges, and online multiplayer!

---

## ✨ Features

### 🤖 AI Opponents with Personalities
- **Rookie Bot**: Perfect for beginners, makes random mistakes
- **The Strategist**: Blocks your moves, plays defensively
- **Chaos Monkey**: Unpredictable and wild gameplay
- **The Oracle**: Unbeatable with optimal strategy

### 📅 Daily Challenges
- New puzzles every day
- Earn XP and rewards
- Build daily streaks
- Compete on global rankings

### 🌐 Online Multiplayer
- Create private rooms with shareable codes
- Quick match with random opponents
- Real-time gameplay via Socket.io
- Rematch functionality

### 🔲 Customizable Grid Sizes
- 3×3 (Classic)
- 4×4 (Pro)
- 5×5 (Expert)
- 6×6 (Master)
- Larger grids require 4-in-a-row to win

### 🎨 Beautiful UI
- **Dark Mode**: Neon glow effects, vibrant colors
- **Light Mode**: Clean, professional design
- Smooth animations and transitions
- Confetti celebrations
- Responsive design for all devices

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation & Running

1. **Start the Backend Server**
   ```bash
   cd server
   npm start
   ```
   Server runs on http://localhost:3001

2. **Start the Frontend (in a new terminal)**
   ```bash
   cd client
   npm run dev
   ```
   App runs on http://localhost:3000

3. **Open your browser** to http://localhost:3000

---

## 🎯 How to Play

1. **Choose Your Mode**
   - Play against AI with different personalities
   - Challenge friends in multiplayer
   - Solve daily puzzles

2. **Select Grid Size**
   - Start with 3×3 for classic gameplay
   - Try larger grids for more challenge

3. **Make Your Move**
   - Click any empty cell to place your symbol
   - Get 3 (or 4) in a row to win
   - Use hints and undo when needed

---

## 🛠️ Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Real-time**: Socket.io
- **Styling**: Custom CSS with CSS Variables
- **Fonts**: Orbitron, Inter (Google Fonts)

---

## 📁 Project Structure

```
tictactoe/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── utils/       # Game logic & AI
│   │   ├── App.jsx      # Main app component
│   │   └── index.css    # Global styles
│   └── package.json
│
├── server/              # Node.js backend
│   ├── index.js         # Express + Socket.io server
│   └── package.json
│
└── README.md
```

---

## 🎮 Game Modes

### vs AI
Battle against 4 unique AI personalities, each with different strategies and difficulty levels.

### Daily Challenge
- 3 new puzzles released daily
- Solve them efficiently to earn maximum XP
- Maintain your streak for bonuses
- Compete on global leaderboards

### Multiplayer
- **Private Rooms**: Create a room and share the code
- **Quick Match**: Auto-match with random players
- **Real-time**: Instant move synchronization
- **Rematch**: Play multiple rounds

---

## 💡 Tips & Strategies

- **Control the center** on 3×3 boards
- **Create forks** to set up multiple winning paths
- **Block corners** to limit opponent options
- Use the **Hint** button when stuck
- **Undo** moves to try different strategies

---

## 🎨 Themes

- **Dark Mode**: Neon-inspired with glowing effects
- **Light Mode**: Professional with smooth gradients
- Toggle anytime from the navbar

---

## 🔧 Configuration

The app supports:
- Customizable player names
- Sound effects (coming soon)
- Animation toggles
- Confetti celebrations

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🙏 Credits

Created with ❤️ by the Kiro AI development environment.

Enjoy the game! 🎉
