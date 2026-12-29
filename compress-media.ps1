param(
    [switch]$SkipBackup = $false,
    [switch]$SkipImages = $false
)

# Compresses the community-service videos and gallery images in place.
# Originals are copied to .\backups\ first (unless -SkipBackup).
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -LiteralPath $root

$videoDir  = "public\images\community-services\videos\compressed"
$imageDir  = "public\images\community-services"
$backupDir = "backups\media-originals"
$imageBackupDir = "backups\community-images-originals"

function Backup-File([string]$path, [string]$dir) {
    if ($SkipBackup) { return }
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    $dest = Join-Path $dir (Split-Path -Leaf $path)
    if (-not (Test-Path $dest)) {
        Copy-Item -LiteralPath $path -Destination $dest -Force
    }
}

# --- Videos ---------------------------------------------------------
$videos = @(
    @{ File = "IMG_7327.mp4"; Scale = "-2:720"; Crf = 30 },
    @{ File = "IMG_7328.mp4"; Scale = "720:-2"; Crf = 28 },
    @{ File = "IMG_7353.mp4"; Scale = "720:-2"; Crf = 28 },
    @{ File = "IMG_7434.mp4"; Scale = "720:-2"; Crf = 28 }
)

foreach ($v in $videos) {
    $in = Join-Path $videoDir $v.File
    if (-not (Test-Path $in)) { Write-Host "Skip missing $($v.File)"; continue }

    Backup-File $in $backupDir
    $before = (Get-Item $in).Length / 1MB
    $out = Join-Path $videoDir ("tmp_" + $v.File)
    Write-Host ("Compressing {0} ({1:N1} MB)..." -f $v.File, $before)

    & ffmpeg -y -hide_banner -loglevel error -i $in `
        -vf "scale=$($v.Scale)" `
        -c:v libx264 -preset veryfast -crf $($v.Crf) `
        -c:a aac -b:a 96k -movflags +faststart $out

    if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed for $($v.File)" }
    Move-Item -LiteralPath $out -Destination $in -Force
    $after = (Get-Item $in).Length / 1MB
    Write-Host ("  -> {0:N1} MB ({1:N0}% smaller)" -f $after, (100 - ($after / $before * 100)))
}

# --- Gallery images (skip small ones) -------------------------------
if (-not $SkipImages) {
    $images = Get-ChildItem $imageDir -Recurse -File -Include *.jpg,*.jpeg |
        Where-Object {
            $_.FullName -notmatch "\\videos\\" -and
            $_.FullName -notmatch "\\testimony\\" -and
            $_.Length -gt 400KB
        }

    foreach ($img in $images) {
        Backup-File $img.FullName $imageBackupDir
        $before = $img.Length / 1MB
        $tmp = Join-Path $img.DirectoryName ("tmp_" + $img.Name)
        & ffmpeg -y -hide_banner -loglevel error -i $img.FullName `
            -vf "scale='min(1600,iw)':-2" -q:v 4 $tmp
        if ($LASTEXITCODE -ne 0) {
            Write-Host "  image skipped (ffmpeg failed): $($img.Name)"
            if (Test-Path $tmp) { Remove-Item $tmp -Force }
            continue
        }
        Move-Item -LiteralPath $tmp -Destination $img.FullName -Force
        $after = (Get-Item $img.FullName).Length / 1MB
        Write-Host ("Image {0}: {1:N2} MB -> {2:N2} MB" -f $img.Name, $before, $after)
    }
}

Write-Host "Media compression complete." -ForegroundColor Green
