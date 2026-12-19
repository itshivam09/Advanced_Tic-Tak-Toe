# Tic Tac Toe Ultimate - Deployment Helper Script

Write-Host ""
Write-Host "🚀 Tic Tac Toe Ultimate - Deployment Helper" -ForegroundColor Cyan
Write-Host ""

Write-Host "This script will help you deploy your game to various platforms." -ForegroundColor Yellow
Write-Host ""

Write-Host "Available deployment options:" -ForegroundColor Green
Write-Host "1. Render (Full-stack - Recommended)" -ForegroundColor White
Write-Host "2. Netlify (Frontend only - need separate backend)" -ForegroundColor White
Write-Host "3. Vercel (Frontend only - need separate backend)" -ForegroundColor White
Write-Host "4. GitHub (Push code to repository)" -ForegroundColor White
Write-Host "5. Build for production (local)" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Select option (1-5)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "📦 Render Deployment" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "To deploy to Render:" -ForegroundColor Yellow
        Write-Host "1. Push your code to GitHub (option 4)" -ForegroundColor White
        Write-Host "2. Go to https://render.com and sign up" -ForegroundColor White
        Write-Host "3. Click 'New +' → 'Blueprint'" -ForegroundColor White
        Write-Host "4. Connect your GitHub repository" -ForegroundColor White
        Write-Host "5. Render will auto-detect render.yaml and deploy both services" -ForegroundColor White
        Write-Host ""
        Write-Host "✅ render.yaml is already configured in your project!" -ForegroundColor Green
        Write-Host ""
    }
    "2" {
        Write-Host ""
        Write-Host "📦 Netlify Deployment" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Installing Netlify CLI..." -ForegroundColor Yellow
        npm install -g netlify-cli
        Write-Host ""
        Write-Host "Building frontend..." -ForegroundColor Yellow
        cd client
        npm run build
        Write-Host ""
        Write-Host "Deploying to Netlify..." -ForegroundColor Yellow
        netlify deploy --prod
        Write-Host ""
        Write-Host "⚠️  Note: You'll need to deploy the backend separately!" -ForegroundColor Yellow
        Write-Host "   Backend can be deployed to Render, Railway, or Heroku" -ForegroundColor White
        Write-Host ""
    }
    "3" {
        Write-Host ""
        Write-Host "📦 Vercel Deployment" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Installing Vercel CLI..." -ForegroundColor Yellow
        npm install -g vercel
        Write-Host ""
        Write-Host "Building frontend..." -ForegroundColor Yellow
        cd client
        npm run build
        Write-Host ""
        Write-Host "Deploying to Vercel..." -ForegroundColor Yellow
        vercel --prod
        Write-Host ""
        Write-Host "⚠️  Note: You'll need to deploy the backend separately!" -ForegroundColor Yellow
        Write-Host "   Backend can be deployed to Render, Railway, or Heroku" -ForegroundColor White
        Write-Host ""
    }
    "4" {
        Write-Host ""
        Write-Host "📦 GitHub Setup" -ForegroundColor Cyan
        Write-Host ""
        
        if (Test-Path .git) {
            Write-Host "Git repository already exists!" -ForegroundColor Green
            Write-Host ""
            Write-Host "Current status:" -ForegroundColor Yellow
            git status
        } else {
            Write-Host "Initializing git repository..." -ForegroundColor Yellow
            git init
            Write-Host "Adding files..." -ForegroundColor Yellow
            git add .
            Write-Host "Creating initial commit..." -ForegroundColor Yellow
            git commit -m "Initial commit - Tic Tac Toe Ultimate"
            Write-Host ""
            Write-Host "✅ Local repository created!" -ForegroundColor Green
        }
        
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Create a new repository on GitHub" -ForegroundColor White
        Write-Host "2. Run these commands:" -ForegroundColor White
        Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git" -ForegroundColor Gray
        Write-Host "   git branch -M main" -ForegroundColor Gray
        Write-Host "   git push -u origin main" -ForegroundColor Gray
        Write-Host ""
    }
    "5" {
        Write-Host ""
        Write-Host "📦 Building for Production" -ForegroundColor Cyan
        Write-Host ""
        
        Write-Host "Building backend..." -ForegroundColor Yellow
        cd server
        if (-not (Test-Path node_modules)) {
            npm install
        }
        Write-Host "✅ Backend ready!" -ForegroundColor Green
        cd ..
        
        Write-Host ""
        Write-Host "Building frontend..." -ForegroundColor Yellow
        cd client
        if (-not (Test-Path node_modules)) {
            npm install
        }
        npm run build
        Write-Host "✅ Frontend built successfully!" -ForegroundColor Green
        Write-Host "   Output: client/dist/" -ForegroundColor Gray
        cd ..
        
        Write-Host ""
        Write-Host "✅ Production build complete!" -ForegroundColor Green
        Write-Host ""
        Write-Host "To test the production build locally:" -ForegroundColor Cyan
        Write-Host "1. Start the backend: cd server && npm start" -ForegroundColor White
        Write-Host "2. Serve the frontend: cd client && npx serve dist -p 3000" -ForegroundColor White
        Write-Host ""
    }
    default {
        Write-Host ""
        Write-Host "❌ Invalid option. Please run the script again." -ForegroundColor Red
        Write-Host ""
    }
}

Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
