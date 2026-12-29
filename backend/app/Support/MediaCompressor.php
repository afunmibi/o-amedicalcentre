<?php

namespace App\Support;

use Illuminate\Support\Facades\Log;

/**
 * Lightweight, dependency-free media compression helpers.
 *
 * Images are re-encoded with GD (resized to a sensible web size).
 * Videos are transcoded by the CompressVideo queued job.
 */
class MediaCompressor
{
    /**
     * Re-encode an image in place, resizing it so its longest side is
     * at most $maxDimension pixels.
     */
    public static function compressImage(string $absolutePath, int $maxDimension = 1600, int $quality = 82): bool
    {
        if (! is_file($absolutePath) || filesize($absolutePath) === 0) {
            return false;
        }

        $info = @getimagesize($absolutePath);
        if ($info === false) {
            return false;
        }

        $mime = $info['mime'] ?? '';

        // Animated GIFs are left untouched to avoid breaking the animation.
        if ($mime === 'image/gif') {
            return false;
        }

        $image = match ($mime) {
            'image/jpeg' => @imagecreatefromjpeg($absolutePath),
            'image/png'  => @imagecreatefrompng($absolutePath),
            'image/webp' => @imagecreatefromwebp($absolutePath),
            default      => null,
        };

        if (! $image) {
            return false;
        }

        $width = imagesx($image);
        $height = imagesy($image);
        $longest = max($width, $height);
        $originalSize = (int) filesize($absolutePath);

        if ($longest > $maxDimension) {
            $ratio = $maxDimension / $longest;
            $newWidth = max(1, (int) round($width * $ratio));
            $newHeight = max(1, (int) round($height * $ratio));

            $resized = imagecreatetruecolor($newWidth, $newHeight);

            if ($mime === 'image/png' || $mime === 'image/webp') {
                imagealphablending($resized, false);
                imagesavealpha($resized, true);
                $transparent = imagecolorallocatealpha($resized, 0, 0, 0, 127);
                imagefilledrectangle($resized, 0, 0, $newWidth, $newHeight, $transparent);
            }

            imagecopyresampled(
                $resized, $image,
                0, 0, 0, 0,
                $newWidth, $newHeight, $width, $height
            );

            imagedestroy($image);
            $image = $resized;
        }

        // Encode into memory so we can compare sizes before overwriting.
        ob_start();
        $encoded = match ($mime) {
            'image/jpeg' => imagejpeg($image, null, $quality),
            'image/png'  => imagepng($image, null, 8),
            'image/webp' => imagewebp($image, null, $quality),
            default      => false,
        };
        $data = ob_get_clean();

        imagedestroy($image);

        if (! $encoded || $data === false || $data === '') {
            Log::warning('Image compression failed', ['path' => $absolutePath, 'mime' => $mime]);

            return false;
        }

        // Never replace a file with a larger one; some images are already
        // optimised and re-encoding at quality 82 can grow them slightly.
        if (strlen($data) >= $originalSize) {
            return false;
        }

        if (file_put_contents($absolutePath, $data) === false) {
            Log::warning('Image compression could not write file', ['path' => $absolutePath]);

            return false;
        }

        return true;
    }
}
