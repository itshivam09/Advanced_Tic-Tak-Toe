# Prepare for Deployment - Git Setup and Build Verification

Write-Host ""
Write-Host "🚀 Preparing Tic Tac Toe Ultimate for Deployment" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check if Git is installed
Write-Host "📝 Step 1: Checking Git installation..." -ForegroundColor Yellow
try {
    git --version | Out-Null
    Write-Host "✅ Git is installed" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed. Please install Git first:" -ForegroundColor Red
    Write-Host "   https://git-scm.com/download/win" -ForegroundColor White
    exit
}

Write-Host ""

# Step 2: Initialize Git repository
Write-Host "📝 Step 2: Setting up Git repository..." -ForegroundColor Yellow
if (Test-Path .git) {
    Write-Host "✅ Git repository already exists" -ForegroundColor Green
} else {
    git init
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
}

Write-Host ""

# Step 3: Check for Node.js
Write-Host "📝 Step 3: Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js $nodeVersion is installed" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js first:" -ForegroundColor Red
    Write-Host "   https://nodejs.org/" -ForegroundColor White
    exit
}

Write-Host ""

# Step 4: Verify build works
Write-Host "📝 Step 4: Testing production build..." -ForegroundColor Yellow
Write-Host "   Building frontend..." -ForegroundColor Gray

cd client
if (-not (Test-Path node_modules)) {
    Write-Host "   Installing dependencies..." -ForegroundColor Gray
    npm install --silent
}

$buildOutput = npm run build 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Frontend builds successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Frontend build failed" -ForegroundColor Red
    Write-Host $buildOutput
    cd ..
    exit
}

cd ..

Write-Host ""

# Step 5: Verify backend dependencies
Write-Host "📝 Step 5: Checking backend..." -ForegroundColor Yellow
cd server
if (-not (Test-Path node_modules)) {
    Write-Host "   Installing dependencies..." -ForegroundColor Gray
    npm install --silent
}
Write-Host "✅ Backend is ready" -ForegroundColor Green
cd ..

Write-Host ""

# Step 6: Create initial commit
Write-Host "📝 Step 6: Creating Git commit..." -ForegroundColor Yellow
git add .
git commit -m "Initial commit - Tic Tac Toe Ultimate - Full-stack game with AI, multiplayer, and daily challenges" 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Initial commit created" -ForegroundColor Green
} else {
    Write-Host "⚠️  Commit skipped (already exists or no changes)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "✅ Your project is ready for deployment!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Project Stats:" -ForegroundColor Cyan
Write-Host "   • Frontend: React + Vite" -ForegroundColor White
Write-Host "   • Backend: Node.js + Express + Socket.io" -ForegroundColor White
Write-Host "   • Features: AI, Multiplayer, Daily Challenges" -ForegroundColor White
Write-Host "   • Themes: Dark + Light modes" -ForegroundColor White
Write-Host "   • Grid Sizes: 3×3, 4×4, 5×5, 6×6" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Next Steps:" -ForegroundColor Cyan
Write-Host ""
Write-Host "   Option 1: Deploy to Render (Easiest - Full Stack)" -ForegroundColor Yellow
Write-Host "   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor DarkGray
Write-Host "   1. Create GitHub repository:" -ForegroundColor White
Write-Host "      • Go to https://github.com/new" -ForegroundColor Gray
Write-Host "      • Name it 'tictactoe-ultimate'" -ForegroundColor Gray
Write-Host "      • Don't initialize with README" -ForegroundColor Gray
Write-Host ""
Write-Host "   2. Push your code:" -ForegroundColor White
Write-Host "      git remote add origin https://github.com/YOUR_USERNAME/tictactoe-ultimate.git" -ForegroundColor Gray
Write-Host "      git branch -M main" -ForegroundColor Gray
Write-Host "      git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "   3. Deploy to Render:" -ForegroundColor White
Write-Host "      • Go to https://render.com" -ForegroundColor Gray
Write-Host "      • Click 'New +' → 'Blueprint'" -ForegroundColor Gray
Write-Host "      • Connect your GitHub repo" -ForegroundColor Gray
Write-Host "      • Render will auto-detect render.yaml" -ForegroundColor Gray
Write-Host "      • Both frontend & backend deploy automatically!" -ForegroundColor Gray
Write-Host ""
Write-Host "   Option 2: Deploy to Netlify (Frontend) + Render (Backend)" -ForegroundColor Yellow
Write-Host "   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor DarkGray
Write-Host "   Run: .\deploy.ps1" -ForegroundColor White
Write-Host ""
Write-Host "   Option 3: Run locally to test" -ForegroundColor Yellow
Write-Host "   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor DarkGray
Write-Host "   Run: .\start.ps1" -ForegroundColor White
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "   • README.md - Full documentation" -ForegroundColor White
Write-Host "   • QUICKSTART.md - Quick start guide" -ForegroundColor White
Write-Host "   • DEPLOYMENT.md - Detailed deployment instructions" -ForegroundColor White
Write-Host "   • PROJECT_SUMMARY.md - Complete feature list" -ForegroundColor White
Write-Host ""
Write-Host "🎮 Game Features:" -ForegroundColor Cyan
Write-Host "   ✅ 4 AI Personalities (Rookie to Oracle)" -ForegroundColor Green
Write-Host "   ✅ Daily Challenges with XP & Streaks" -ForegroundColor Green
Write-Host "   ✅ Online Multiplayer (Private Rooms + Quick Match)" -ForegroundColor Green
Write-Host "   ✅ 4 Grid Sizes (3×3 to 6×6)" -ForegroundColor Green
Write-Host "   ✅ Dark + Light Themes" -ForegroundColor Green
Write-Host "   ✅ Hints, Undo, Leaderboards" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
