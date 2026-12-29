<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\Process\ExecutableFinder;
use Symfony\Component\Process\Process;

/**
 * Compresses an uploaded community-service video in the background.
 *
 * The file is replaced in place, so the URL stored in the database keeps
 * working. If ffmpeg is unavailable (common on shared hosting) the upload
 * is simply left as-is and a warning is logged.
 */
class CompressVideo implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $timeout = 3600;
    public int $tries = 1;

    public function __construct(public string $path)
    {
    }

    public function handle(): void
    {
        $extension = strtolower(pathinfo($this->path, PATHINFO_EXTENSION));
        if (! in_array($extension, ['mp4', 'm4v'], true)) {
            Log::info('Video compression skipped (unsupported container)', ['path' => $this->path]);

            return;
        }

        $disk = Storage::disk('public');
        $input = $disk->path($this->path);

        if (! is_file($input) || filesize($input) === 0) {
            return;
        }

        $finder = new ExecutableFinder();
        $ffmpeg = $finder->find('ffmpeg');

        if (! $ffmpeg) {
            Log::warning('Video compression skipped: ffmpeg not found', ['path' => $this->path]);

            return;
        }

        // Keep the short side at 720px, whether the video is landscape or
        // portrait. -2 lets ffmpeg pick an even value for the other side.
        $scale = "w='if(gt(iw,ih),-2,720)':h='if(gt(iw,ih),720,-2)'";

        $temporary = $input.'.compressing.mp4';

        try {
            $process = new Process([
                $ffmpeg, '-y', '-hide_banner', '-loglevel', 'error',
                '-i', $input,
                '-vf', 'scale='.$scale,
                '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28',
                '-c:a', 'aac', '-b:a', '96k',
                '-movflags', '+faststart',
                $temporary,
            ]);
            $process->setTimeout(3500);
            $process->run();
        } catch (\Throwable $e) {
            @unlink($temporary);
            Log::warning('Video compression could not start', [
                'path' => $this->path,
                'error' => $e->getMessage(),
            ]);

            return;
        }

        if (
            $process->isSuccessful()
            && is_file($temporary)
            && filesize($temporary) > 0
            && filesize($temporary) < filesize($input)
        ) {
            rename($temporary, $input);
            Log::info('Video compressed', [
                'path' => $this->path,
                'bytes' => filesize($input),
            ]);
        } else {
            @unlink($temporary);
            Log::warning('Video compression failed or produced a larger file', [
                'path' => $this->path,
                'error' => $process->getErrorOutput(),
            ]);
        }
    }
}
