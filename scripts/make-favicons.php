<?php

// Generate favicon + apple-touch-icon files from the site logo.
//
// Usage (from the project root):
//   php scripts/make-favicons.php .
//
// The logo is read from public/images/logo.jpg and the icons are written
// into public/. Rebuild the frontend afterwards so they are copied to dist/.

$root = rtrim($argv[1] ?? '.', "/\\");
$srcPath = $root.'/public/images/logo.jpg';

if (! file_exists($srcPath)) {
    fwrite(STDERR, "Logo not found: {$srcPath}\n");
    exit(1);
}

$info = getimagesize($srcPath);
echo "Source logo: {$info[0]}x{$info[1]} {$info['mime']}\n";

$src = imagecreatefromjpeg($srcPath);

function makeSquare($src, int $size)
{
    $w = imagesx($src);
    $h = imagesy($src);
    $canvas = imagecreatetruecolor($size, $size);

    // White background keeps the logo edges clean if it is not square.
    $white = imagecolorallocate($canvas, 255, 255, 255);
    imagefill($canvas, 0, 0, $white);

    $scale = min($size / $w, $size / $h);
    $nw = (int) round($w * $scale);
    $nh = (int) round($h * $scale);

    imagecopyresampled(
        $canvas, $src,
        (int) (($size - $nw) / 2), (int) (($size - $nh) / 2),
        0, 0, $nw, $nh, $w, $h
    );

    return $canvas;
}

$wanted = [32, 48, 180, 192, 512];
$paths = [];

foreach ($wanted as $size) {
    $img = makeSquare($src, $size);
    $path = $root."/public/favicon-{$size}.png";
    imagepng($img, $path, 9);
    imagedestroy($img);
    $paths[$size] = $path;
    echo "wrote public/favicon-{$size}.png\n";
}

copy($paths[180], $root.'/public/apple-touch-icon.png');
echo "wrote public/apple-touch-icon.png\n";

// ICO container with a 48x48 PNG payload (supported by modern browsers).
$png = file_get_contents($paths[48]);
$ico = pack('vvv', 0, 1, 1)
     .pack('CCCCvvVV', 48, 48, 0, 0, 1, 32, strlen($png), 22)
     .$png;

file_put_contents($root.'/public/favicon.ico', $ico);
echo 'wrote public/favicon.ico ('.strlen($ico)." bytes)\n";

imagedestroy($src);
