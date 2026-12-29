<?php

namespace App\Support;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class Tracking
{
    private static array $sourceMap = [
        'google' => 'google',
        'bing' => 'bing',
        'yandex' => 'yandex',
        'duckduckgo' => 'duckduckgo',
        'facebook' => 'facebook',
        'instagram' => 'instagram',
        'whatsapp' => 'whatsapp',
        'wa.me' => 'whatsapp',
        'linkedin' => 'linkedin',
        'twitter' => 'twitter',
        'x.com' => 'twitter',
        'youtube' => 'youtube',
        'tiktok' => 'tiktok',
        'pinterest' => 'pinterest',
        'reddit' => 'reddit',
        't.me' => 'telegram',
        'telegram' => 'telegram',
    ];

    public static function sourceOf(?string $referrer): string
    {
        if (! $referrer) return 'direct';

        $host = strtolower((string) parse_url($referrer, PHP_URL_HOST));
        $path = strtolower((string) parse_url($referrer, PHP_URL_PATH));

        foreach (self::$sourceMap as $needle => $source) {
            if ($needle !== 'wa.me' && $needle !== 't.me' && $needle !== 'x.com') {
                if (str_contains($host, $needle)) return $source;
            }
            if (str_contains($host, $needle) || str_contains($path, $needle)) return $source;
        }

        return 'other';
    }

    public static function domainOf(?string $referrer): ?string
    {
        if (! $referrer) return null;

        $host = parse_url($referrer, PHP_URL_HOST);
        if (! $host) return null;

        return str_starts_with($host, 'www.') ? substr($host, 4) : $host;
    }

    public static function deviceOf(?string $ua): string
    {
        if (! $ua) return 'unknown';

        $ua = strtolower($ua);

        if (str_contains($ua, 'tablet') || str_contains($ua, 'ipad')) return 'tablet';
        if (str_contains($ua, 'mobile') || str_contains($ua, 'android') || str_contains($ua, 'iphone')) return 'mobile';

        return 'desktop';
    }

    public static function isBot(?string $ua): bool
    {
        if (! $ua) return false;

        return (bool) preg_match('/bot|crawl|spider|slurp|python|wget|curl|facebookexternalhit|headless|uptimerobot|monitor|preview|semrush|ahrefs|mj12bot|dotbot|scrapy/i', $ua);
    }

    public static function ipOf(Request $request): ?string
    {
        if ($request->hasHeader('CF-Connecting-IP')) {
            return $request->header('CF-Connecting-IP');
        }

        $forwarded = $request->header('X-Forwarded-For');
        if ($forwarded) {
            return trim(explode(',', $forwarded)[0]);
        }

        return $request->ip();
    }

    public static function geoOf(Request $request): array
    {
        $ip = self::ipOf($request);

        if (! $ip || in_array($ip, ['127.0.0.1', '::1'], true)) {
            return ['country' => null, 'city' => null];
        }

        if ($country = $request->header('CF-IPCountry')) {
            return [
                'country' => $country,
                'city' => $request->header('CF-IPCity'),
            ];
        }

        $cacheKey = 'geo:' . $ip;
        $cached = Cache::get($cacheKey);
        if (is_array($cached)) return $cached;

        $result = ['country' => null, 'city' => null];

        try {
            $json = @file_get_contents(
                'http://ip-api.com/json/' . $ip . '?fields=status,country,city',
                false,
                stream_context_create([
                    'http' => [
                        'timeout' => 2,
                        'ignore_errors' => true,
                    ],
                ])
            );
            $data = json_decode((string) $json, true);

            if (is_array($data) && ($data['status'] ?? '') === 'success') {
                $result = [
                    'country' => $data['country'] ?? null,
                    'city' => $data['city'] ?? null,
                ];
            }
        } catch (\Throwable $e) {
            // ip-api down or blocked — continue with nulls
        }

        $ttl = $result['country']
            ? now()->addDays(30)
            : now()->addHour();

        Cache::put($cacheKey, $result, $ttl);

        return $result;
    }
}