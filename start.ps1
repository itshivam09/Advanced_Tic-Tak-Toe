# Tic Tac Toe Ultimate - Startup Script

Write-Host ""
Write-Host "🎮 Tic Tac Toe Ultimate - Starting..." -ForegroundColor Cyan
Write-Host "Think. Play. Win." -ForegroundColor Magenta
Write-Host ""

# Start server in background
Write-Host "Starting backend server on http://localhost:3001..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\server'; Write-Host '🚀 Server Starting...' -ForegroundColor Green; npm start"

# Wait a moment for server to initialize
Start-Sleep -Seconds 2

# Start client
Write-Host "Starting frontend on http://localhost:3000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\client'; Write-Host '🎨 Client Starting...' -ForegroundColor Green; npm run dev"

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📌 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "📌 Backend:  http://localhost:3001" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to open the game in your browser..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Start-Process "http://localhost:3000"
