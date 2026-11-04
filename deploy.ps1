# Vercel Deployment Script
# This script deploys both Backend and Frontend to Vercel

$ErrorActionPreference = "Stop"

# Environment variables
$env:DATABASE_URL = "mongodb+srv://admin:admin@scrsdb.0pnx2.mongodb.net/scrs?retryWrites=true&w=majority"
$env:JWT_SECRET = "ZjU2YmNkODk0YmQ2NGZiMjY4OWI4OGZlMTI0YTA5YTQ="
$env:MAIL_USER = "scrsofficial@gmail.com"
$env:MAIL_PASSWORD = "bjsppqwoxumhakjm"
$env:REGISTRAR_EMAIL = "registrar@scrs.edu"
$env:JWT_EXPIRATION = "24h"
$env:MAIL_SERVICE = "gmail"
$env:NODE_ENV = "production"

Write-Host "╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   SCRS Vercel Deployment Script       ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Step 1: Deploy Backend
Write-Host "📦 Step 1: Deploying Backend..." -ForegroundColor Yellow
Set-Location Backend

Write-Host "  Building backend..." -ForegroundColor Gray
npm run build 2>&1 | Select-Object -Last 3

Write-Host "  Deploying to Vercel..." -ForegroundColor Gray
vercel deploy --prod --yes 2>&1 | Tee-Object -Variable backendOutput | Select-Object -Last 10

$backendUrl = $backendOutput | Select-String "https://.*\.vercel\.app" | Select-Object -First 1 -ExpandProperty Line
Write-Host "  ✅ Backend deployed: $backendUrl" -ForegroundColor Green
Write-Host ""

# Step 2: Deploy Frontend
Write-Host "📦 Step 2: Deploying Frontend..." -ForegroundColor Yellow
Set-Location ..
Set-Location Frontend

# Set frontend env var to point to backend
$env:VITE_API_URL = "$backendUrl/api/v1"

Write-Host "  Building frontend..." -ForegroundColor Gray
npm run build 2>&1 | Select-Object -Last 3

Write-Host "  Deploying to Vercel..." -ForegroundColor Gray
vercel deploy --prod --yes 2>&1 | Tee-Object -Variable frontendOutput | Select-Object -Last 10

$frontendUrl = $frontendOutput | Select-String "https://.*\.vercel\.app" | Select-Object -First 1 -ExpandProperty Line
Write-Host "  ✅ Frontend deployed: $frontendUrl" -ForegroundColor Green
Write-Host ""

# Step 3: Verify
Write-Host "✔️  Verification" -ForegroundColor Yellow
Write-Host "  Backend URL: $backendUrl" -ForegroundColor Cyan
Write-Host "  Frontend URL: $frontendUrl" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Next steps:" -ForegroundColor Gray
Write-Host "  1. Test backend health: GET $backendUrl/api/v1/health" -ForegroundColor Gray
Write-Host "  2. Open frontend: $frontendUrl" -ForegroundColor Gray
Write-Host "  3. Test contact form submission" -ForegroundColor Gray
Write-Host ""
Write-Host "✅ Deployment Complete!" -ForegroundColor Green
