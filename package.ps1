param(
    [switch]$SkipBuild = $false,
    [switch]$SkipVideos = $false
)

# Builds the frontend, copies it into backend/public, then creates
# upload-ready zip files in .\deploy\ :
#
#   oa-medical-centre-app.zip  -> code + vendor + built frontend + images
#                                 (NO .env, NO logs, NO large videos)
#   media-videos.zip           -> the compressed community-service videos
#
# Usage:
#   .\package.ps1                 # build + package
#   .\package.ps1 -SkipBuild      # package the current backend/public
#   .\package.ps1 -SkipVideos     # code package only

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -LiteralPath $root

if (-not $SkipBuild) {
    Write-Host "=== Building + deploying frontend ===" -ForegroundColor Cyan
    & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $root "deploy.ps1")
    if ($LASTEXITCODE -ne 0) { throw "deploy.ps1 failed with exit code $LASTEXITCODE" }
}

$backend = Join-Path $root "backend"
$deploy  = Join-Path $root "deploy"
$stage   = Join-Path $deploy "stage"
$appZip  = Join-Path $deploy "oa-medical-centre-app.zip"
$vidZip  = Join-Path $deploy "media-videos.zip"

if (Test-Path $deploy) { Remove-Item $deploy -Recurse -Force }
New-Item -ItemType Directory -Path $stage | Out-Null

# --- Directories never shipped -------------------------------------
$excludeDirs = @(
    (Join-Path $backend "storage\logs"),
    (Join-Path $backend "storage\app\public"),                                # local test uploads; recreated empty
    (Join-Path $backend "storage\framework\cache\data"),
    (Join-Path $backend "storage\framework\sessions"),
    (Join-Path $backend "storage\framework\views"),
    (Join-Path $backend "public\storage"),                                  # recreated on server
    (Join-Path $backend "public\images\community-services\videos"),         # shipped separately
    (Join-Path $backend "node_modules"),
    (Join-Path $backend ".git")
)

# --- Files never shipped (secrets / environment-specific caches) ---
$excludeFiles = @(
    (Join-Path $backend ".env"),
    (Join-Path $backend ".env.bak"),
    (Join-Path $backend ".env.backup"),
    (Join-Path $backend ".phpunit.result.cache"),
    (Join-Path $backend "public.zip"),                                      # stale build artifact
    (Join-Path $backend "bootstrap\cache\config.php"),
    (Join-Path $backend "bootstrap\cache\routes-v7.php"),
    (Join-Path $backend "bootstrap\cache\events.php")
)

Write-Host "=== Staging backend (excluding secrets, logs and videos) ===" -ForegroundColor Cyan
$rcArgs = @($backend, $stage, "/E", "/XD") + $excludeDirs + @("/XF") + $excludeFiles +
          @("/NFL", "/NDL", "/NJH", "/NJS", "/R:2", "/W:2")
$p = Start-Process -FilePath "robocopy.exe" -ArgumentList $rcArgs -NoNewWindow -Wait -PassThru
if ($p.ExitCode -ge 8) { throw "robocopy failed with exit code $($p.ExitCode)" }

# Empty folders Laravel needs at runtime (their contents are excluded).
foreach ($d in @(
    "storage\logs",
    "storage\app\public",
    "storage\framework\cache\data",
    "storage\framework\sessions",
    "storage\framework\views"
)) {
    New-Item -ItemType Directory -Force -Path (Join-Path $stage $d) | Out-Null
}

# --- Zip with forward-slash entry names (required on Linux/cPanel) ---
$sevenZip = $null
foreach ($candidate in @("C:\Program Files\7-Zip\7z.exe", "C:\Program Files (x86)\7-Zip\7z.exe")) {
    if (Test-Path $candidate) { $sevenZip = $candidate; break }
}
if (-not $sevenZip) {
    $cmd = Get-Command 7z.exe -ErrorAction SilentlyContinue
    if ($cmd) { $sevenZip = $cmd.Source }
}

function New-ZipFromFolder([string]$source, [string]$target, [string]$level) {
    if (Test-Path $target) { Remove-Item $target -Force }
    if ($sevenZip) {
        Push-Location -LiteralPath $source
        try {
            & $sevenZip a -tzip "-mx=$level" $target "." | Out-Null
            if ($LASTEXITCODE -ge 2) { throw "7-Zip failed with exit code $LASTEXITCODE" }
        } finally {
            Pop-Location
        }
    } else {
        # bsdtar (built into Windows 10+) also writes forward slashes.
        & tar -a -c -f $target -C $source .
        if ($LASTEXITCODE -ne 0) {
            throw "Could not create $target. Install 7-Zip or use a newer Windows 'tar'."
        }
    }
}

Write-Host "=== Creating app zip ===" -ForegroundColor Cyan
New-ZipFromFolder $stage $appZip "9"

if (-not $SkipVideos) {
    $videos = Join-Path $backend "public\images\community-services\videos"
    if (Test-Path $videos) {
        Write-Host "=== Creating media-videos zip (already compressed, stored) ===" -ForegroundColor Cyan
        New-ZipFromFolder $videos $vidZip "0"
    }
}

Remove-Item $stage -Recurse -Force

Write-Host ""
Write-Host "=== Done ===" -ForegroundColor Green
Get-ChildItem $deploy -File | ForEach-Object {
    "{0,10:N1} MB  {1}" -f ($_.Length / 1MB), $_.Name
}
