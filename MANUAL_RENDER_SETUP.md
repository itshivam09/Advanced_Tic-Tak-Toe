# 🛠️ Manual Render Setup (If Blueprint Fails)

If the Blueprint has issues, follow these steps for manual deployment:

---

## 🔧 Step 1: Deploy Backend First

1. **Go to**: https://dashboard.render.com/create?type=web

2. **Connect Repository**: `Advanced_Tic-Tak-Toe`

3. **Configure Backend**:
   ```
   Name: tictactoe-backend
   Region: Oregon (US West)
   Branch: main
   Root Directory: server
   Runtime: Node
   Build Command: npm install
   Start Command: npm start
   Plan: Free
   ```

4. **Add Environment Variables**:
   ```
   NODE_ENV = production
   ```

5. **Click "Create Web Service"**

6. **Wait for deployment** (~5 minutes)

7. **Copy the Backend URL** (looks like: `https://tictactoe-backend-xxxx.onrender.com`)

---

## 🎨 Step 2: Deploy Frontend

1. **Go to**: https://dashboard.render.com/create?type=static

2. **Connect Repository**: `Advanced_Tic-Tak-Toe`

3. **Configure Frontend**:
   ```
   Name: tictactoe-frontend
   Branch: main
   Root Directory: client
   Build Command: npm install && npm run build
   Publish Directory: dist
   ```

4. **Add Environment Variable**:
   ```
   VITE_API_URL = [PASTE YOUR BACKEND URL HERE]
   ```
   Example: `VITE_API_URL = https://tictactoe-backend-xxxx.onrender.com`

5. **Click "Create Static Site"**

6. **Wait for deployment** (~5 minutes)

7. **Copy the Frontend URL** (looks like: `https://tictactoe-frontend-yyyy.onrender.com`)

---

## ✅ Your URLs

After both are deployed:

**Backend**: `https://tictactoe-backend-xxxx.onrender.com`  
**Frontend**: `https://tictactoe-frontend-yyyy.onrender.com`

**The Frontend URL is your game link!** Share it with everyone! 🎮

---

## 🧪 Test Your Deployment

1. **Open Frontend URL** in browser
2. **Test AI Game**: Play vs Rookie Bot
3. **Test Multiplayer**: 
   - Open URL in 2 different browsers
   - Create a room in one
   - Join with code in the other
4. **Test Daily Challenges**: Try a challenge

---

## 🔥 Common Issues & Fixes

### Backend Fails to Start
- Check logs in Render dashboard
- Ensure `package.json` exists in `server/` folder
- Verify Node.js version (should be 18+)

### Frontend Can't Connect to Backend
- Verify `VITE_API_URL` environment variable is set
- Ensure backend URL is correct (with https://)
- Redeploy frontend after adding env var

### Multiplayer Not Working
- Backend must be running
- Check browser console for WebSocket errors
- Verify CORS is enabled (already configured in code)

### Build Timeout
- Free tier can be slow
- Wait patiently (~10 minutes max)
- Check build logs for actual errors

---

## 📊 Deployment Status Checklist

- [ ] Backend deployed successfully
- [ ] Backend URL copied
- [ ] Frontend environment variable set
- [ ] Frontend deployed successfully
- [ ] Frontend URL copied
- [ ] Game loads in browser
- [ ] AI gameplay works
- [ ] Multiplayer connects
- [ ] Daily challenges load

---

## 🎉 After Successful Deployment

**Share your game:**
- Post on social media
- Add to portfolio
- Share with friends
- Show in job interviews!

**Your game features that work online:**
✅ 4 AI opponents with different difficulties
✅ Real-time multiplayer
✅ Daily challenges with leaderboards
✅ 4 grid sizes (3×3 to 6×6)
✅ Dark and light themes
✅ Mobile responsive

---

**Send me your URLs after deployment and I'll verify everything works!** 🚀
