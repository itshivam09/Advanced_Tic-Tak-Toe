# 🚀 Deployment Guide - Tic Tac Toe Ultimate

This guide covers multiple deployment options for your full-stack game.

---

## 📋 What We're Deploying

- **Frontend**: React + Vite (static files)
- **Backend**: Node.js + Express + Socket.io (needs to run continuously)
- **Features**: Real-time multiplayer via WebSockets

---

## 🎯 Recommended: Render (Easiest Full-Stack Option)

Render provides free hosting for both frontend and backend with WebSocket support.

### Step 1: Prepare for Deployment

1. **Create a GitHub repository** and push your code:
```bash
cd "c:\Users\ayush\Downloads\Kiro-Build learn\tictactoe"
git init
git add .
git commit -m "Initial commit - Tic Tac Toe Ultimate"
# Create a repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/tictactoe-ultimate.git
git push -u origin main
```

### Step 2: Deploy Backend to Render

1. Go to [render.com](https://render.com) and sign up
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `tictactoe-backend`
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
5. Click **Create Web Service**
6. Wait for deployment (you'll get a URL like `https://tictactoe-backend.onrender.com`)

### Step 3: Deploy Frontend to Render

1. Click **New +** → **Static Site**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `tictactoe-game`
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. **Add Environment Variable**:
   - Key: `VITE_API_URL`
   - Value: `https://tictactoe-backend.onrender.com` (your backend URL)
5. Click **Create Static Site**

### Step 4: Update Frontend to Use Backend URL

You'll need to update the Socket.io connection in the frontend to use the production backend URL.

---

## 🌐 Alternative: Netlify + Backend Elsewhere

### Deploy Frontend to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the frontend:
```bash
cd client
npm run build
```

3. Deploy:
```bash
netlify deploy --prod
```

4. Follow the prompts to create a new site

### Deploy Backend Options:
- **Railway**: Similar to Render, great for Node.js
- **Heroku**: Classic option (requires payment now)
- **Fly.io**: Free tier available
- **AWS/GCP/Azure**: More complex but scalable

---

## 🔧 Configuration Updates Needed

### 1. Update Socket.io Connection

In `client/src/components/MultiplayerScreen.jsx`, update the connection:

```javascript
// Development
socket = io('/', { transports: ['websocket', 'polling'] });

// Production
socket = io(import.meta.env.VITE_API_URL || '/', { 
  transports: ['websocket', 'polling'] 
});
```

### 2. Update CORS in Backend

In `server/index.js`, update CORS:

```javascript
const io = new Server(server, {
  cors: {
    origin: ['https://your-frontend-url.netlify.app', 'http://localhost:3000'],
    methods: ['GET', 'POST'],
  },
});
```

### 3. Environment Variables

Create `.env` files:

**client/.env.production:**
```
VITE_API_URL=https://your-backend-url.onrender.com
```

**server/.env:**
```
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://your-frontend-url.netlify.app
```

---

## 🐳 Docker Deployment (Advanced)

If you want to use Docker:

### Dockerfile for Backend
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3001
CMD ["npm", "start"]
```

### Dockerfile for Frontend
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## ✅ Deployment Checklist

Before deploying, ensure:

- [ ] All features work locally
- [ ] Environment variables are set
- [ ] CORS is configured for production URLs
- [ ] Socket.io connection points to production backend
- [ ] Database/storage is persistent (not in-memory)
- [ ] Error handling is production-ready
- [ ] Build succeeds without errors

---

## 🎮 Post-Deployment Testing

After deployment, test:

1. **AI Game**: Play against all 4 AI opponents
2. **Daily Challenges**: Complete a challenge
3. **Multiplayer**: 
   - Create a private room
   - Join with another device/browser
   - Play a full game
   - Test rematch
4. **Theme Toggle**: Switch between dark/light
5. **Grid Sizes**: Test all sizes (3×3 through 6×6)

---

## 🔥 Quick Deploy Commands

### Option 1: Render (Recommended)
1. Push to GitHub
2. Connect to Render
3. Deploy both services
4. Update environment variables

### Option 2: Netlify + Railway
```bash
# Frontend to Netlify
cd client
npm run build
netlify deploy --prod

# Backend to Railway
railway login
railway init
railway up
```

### Option 3: Vercel (Frontend Only)
```bash
cd client
npm install -g vercel
vercel
```

---

## 📚 Resources

- [Render Docs](https://render.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Railway Docs](https://docs.railway.app)
- [Socket.io Deployment Guide](https://socket.io/docs/v4/server-deployment/)

---

## 🆘 Troubleshooting

**WebSocket connection fails:**
- Ensure backend allows WebSocket upgrades
- Check CORS settings
- Verify backend URL in frontend

**Build fails:**
- Check Node version (use 18+)
- Clear node_modules and reinstall
- Check for TypeScript errors

**Multiplayer not working:**
- Verify Socket.io server is running
- Check browser console for connection errors
- Ensure both frontend and backend are deployed

---

Good luck with deployment! 🚀
