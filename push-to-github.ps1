# Push to GitHub Helper Script

Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   Push Tic Tac Toe Ultimate to GitHub" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Git repository is ready with:" -ForegroundColor Green
Write-Host "  - All files committed" -ForegroundColor White
Write-Host "  - Branch: main" -ForegroundColor White
Write-Host "  - 43 files, 5103+ lines of code" -ForegroundColor White
Write-Host ""

Write-Host "Which GitHub account do you want to use?" -ForegroundColor Yellow
Write-Host "1. itsshivam09" -ForegroundColor White
Write-Host "2. kumarAyush24029" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1 or 2)"

if ($choice -eq "1") {
    $username = "itsshivam09"
    $name = "Shivam Kumar"
} elseif ($choice -eq "2") {
    $username = "kumarAyush24029"
    $name = "Ayush Kumar"
} else {
    Write-Host "Invalid choice. Exiting..." -ForegroundColor Red
    exit
}

Write-Host ""
Write-Host "Selected account: $username" -ForegroundColor Green
Write-Host ""

# Configure Git user
Write-Host "Configuring Git user..." -ForegroundColor Yellow
git config user.name "$name"
git config user.email "$username@users.noreply.github.com"

# Remove existing remote if any
git remote remove origin 2>$null

# Add new remote
Write-Host "Setting up remote..." -ForegroundColor Yellow
git remote add origin "https://github.com/$username/tictactoe-ultimate.git"

Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   IMPORTANT: Create the repository on GitHub first!" -ForegroundColor Yellow
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Go to: https://github.com/new" -ForegroundColor White
Write-Host "2. Repository name: tictactoe-ultimate" -ForegroundColor White
Write-Host "3. Description: Full-featured Tic Tac Toe game" -ForegroundColor White
Write-Host "4. Make it Public" -ForegroundColor White
Write-Host "5. DO NOT initialize with README" -ForegroundColor White
Write-Host "6. Click 'Create repository'" -ForegroundColor White
Write-Host ""

$continue = Read-Host "Have you created the repository on GitHub? (y/n)"

if ($continue -ne "y") {
    Write-Host ""
    Write-Host "Opening GitHub in your browser..." -ForegroundColor Yellow
    Start-Process "https://github.com/new"
    Write-Host ""
    Write-Host "After creating the repository, run this script again!" -ForegroundColor Green
    Write-Host ""
    exit
}

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "==================================================" -ForegroundColor Green
    Write-Host "   SUCCESS! Code pushed to GitHub!" -ForegroundColor Green
    Write-Host "==================================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your repository is now live at:" -ForegroundColor Cyan
    Write-Host "https://github.com/$username/tictactoe-ultimate" -ForegroundColor White
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. View your code on GitHub" -ForegroundColor White
    Write-Host "2. Deploy to Render: https://render.com" -ForegroundColor White
    Write-Host "3. Share with friends!" -ForegroundColor White
    Write-Host ""
    
    $openRepo = Read-Host "Open repository in browser? (y/n)"
    if ($openRepo -eq "y") {
        Start-Process "https://github.com/$username/tictactoe-ultimate"
    }
} else {
    Write-Host ""
    Write-Host "==================================================" -ForegroundColor Red
    Write-Host "   Push failed - Authentication required" -ForegroundColor Red
    Write-Host "==================================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Options to authenticate:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Personal Access Token (Recommended):" -ForegroundColor White
    Write-Host "   - Go to: https://github.com/settings/tokens/new" -ForegroundColor Gray
    Write-Host "   - Create token with 'repo' scope" -ForegroundColor Gray
    Write-Host "   - Use token as password when prompted" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. GitHub CLI:" -ForegroundColor White
    Write-Host "   - Install: winget install GitHub.cli" -ForegroundColor Gray
    Write-Host "   - Login: gh auth login" -ForegroundColor Gray
    Write-Host "   - Then run: gh repo create tictactoe-ultimate --public --source=. --push" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. SSH Key:" -ForegroundColor White
    Write-Host "   - Generate: ssh-keygen -t ed25519" -ForegroundColor Gray
    Write-Host "   - Add to GitHub: https://github.com/settings/keys" -ForegroundColor Gray
    Write-Host "   - Change remote: git remote set-url origin git@github.com:$username/tictactoe-ultimate.git" -ForegroundColor Gray
    Write-Host ""
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
