param(
    [switch]$Install = $false
)

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPublic = Join-Path $projectRoot "backend\public"
$dist = Join-Path $projectRoot "dist"

if ($Install) {
    Write-Host "=== Installing dependencies ===" -ForegroundColor Cyan
    Set-Location -LiteralPath $projectRoot
    npm install
    Set-Location -LiteralPath (Join-Path $projectRoot "backend")
    composer install --no-dev --optimize-autoloader
    Set-Location -LiteralPath $projectRoot
    Write-Host "Dependencies installed." -ForegroundColor Green
}

Write-Host "=== Building frontend ===" -ForegroundColor Cyan
Set-Location -LiteralPath $projectRoot
npm run build

Write-Host "=== Deploying to backend/public ===" -ForegroundColor Cyan

# Keep the Laravel front controller, rewrite rules and storage link.
# Everything else is build output and is replaced below.
$keep = @(".htaccess", "index.php", "storage")
Get-ChildItem -LiteralPath $backendPublic | Where-Object {
    $_.Name -notin $keep
} | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue

# Vite's dist folder already contains the built SPA plus every file from
# /public (images, PDFs, favicons, robots.txt, ...), so copy it wholesale.
Copy-Item -Path (Join-Path $dist "*") -Destination $backendPublic -Recurse -Force

Write-Host "=== Backend deployment prep ===" -ForegroundColor Cyan
Set-Location -LiteralPath (Join-Path $projectRoot "backend")

# Never cache config locally: the cache would contain this machine's .env.
# The server builds its own caches after upload (see DEPLOYMENT.md).
php artisan optimize:clear

if (-not (Test-Path (Join-Path $backendPublic "storage"))) {
    php artisan storage:link
}

Write-Host "=== Deploy complete! ===" -ForegroundColor Green
Write-Host "Run: php backend/artisan serve" -ForegroundColor Yellow
