# Quick verification that everything is ready

Write-Host ""
Write-Host "Verifying project is ready for deployment..." -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Check Git
Write-Host "[1/5] Checking Git..." -ForegroundColor Yellow
try {
    git --version | Out-Null
    Write-Host "      Git: OK" -ForegroundColor Green
} catch {
    Write-Host "      Git: NOT FOUND" -ForegroundColor Red
    $allGood = $false
}

# Check Node.js
Write-Host "[2/5] Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVer = node --version
    Write-Host "      Node.js: OK ($nodeVer)" -ForegroundColor Green
} catch {
    Write-Host "      Node.js: NOT FOUND" -ForegroundColor Red
    $allGood = $false
}

# Check server dependencies
Write-Host "[3/5] Checking server..." -ForegroundColor Yellow
if (Test-Path "server\node_modules") {
    Write-Host "      Server dependencies: OK" -ForegroundColor Green
} else {
    Write-Host "      Server dependencies: MISSING (run: cd server && npm install)" -ForegroundColor Yellow
}

# Check client dependencies
Write-Host "[4/5] Checking client..." -ForegroundColor Yellow
if (Test-Path "client\node_modules") {
    Write-Host "      Client dependencies: OK" -ForegroundColor Green
} else {
    Write-Host "      Client dependencies: MISSING (run: cd client && npm install)" -ForegroundColor Yellow
}

# Check if servers are running
Write-Host "[5/5] Checking if servers are running..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001" -TimeoutSec 2 -UseBasicParsing -ErrorAction SilentlyContinue
    Write-Host "      Backend server: RUNNING on port 3001" -ForegroundColor Green
} catch {
    Write-Host "      Backend server: NOT RUNNING" -ForegroundColor Yellow
}

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 2 -UseBasicParsing -ErrorAction SilentlyContinue
    Write-Host "      Frontend server: RUNNING on port 3000" -ForegroundColor Green
} catch {
    Write-Host "      Frontend server: NOT RUNNING" -ForegroundColor Yellow
}

Write-Host ""
if ($allGood) {
    Write-Host "Project is ready for deployment!" -ForegroundColor Green
} else {
    Write-Host "Please install missing dependencies before deploying." -ForegroundColor Yellow
}
Write-Host ""
