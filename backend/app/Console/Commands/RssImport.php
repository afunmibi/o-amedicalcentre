<?php

namespace App\Console\Commands;

use App\Models\BlogImportSource;
use App\Models\BlogPost;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class RssImport extends Command
{
    protected $signature = 'rss:import {--source= : Import from a specific source ID}';
    protected $description = 'Import blog posts from configured RSS feed sources';

    public function handle(): void
    {
        $sources = BlogImportSource::where('active', true)
            ->when($this->option('source'), fn ($q, $id) => $q->where('id', $id))
            ->get();

        if ($sources->isEmpty()) {
            $this->warn('No active RSS sources found.');
            return;
        }

        $imported = 0;
        $skipped = 0;

        foreach ($sources as $source) {
            $this->info("Fetching: {$source->name} ({$source->feed_url})");

            try {
                $response = Http::timeout(15)
                    ->withOptions(['verify' => false])
                    ->withHeaders(['User-Agent' => 'Mozilla/5.0 (compatible; OAMedicalCentre/1.0)'])
                    ->get($source->feed_url);

                if (!$response->successful()) {
                    $this->error("  Failed to fetch: HTTP {$response->status()}");
                    continue;
                }

                $xml = simplexml_load_string($response->body());
                if (!$xml) {
                    $this->error("  Invalid XML");
                    continue;
                }

                $items = [];
                // RSS 2.0
                if (isset($xml->channel->item)) {
                    $items = $xml->channel->item;
                }
                // Atom
                elseif (isset($xml->entry)) {
                    $items = $xml->entry;
                }

                $limit = max(1, $source->max_per_import ?? 2);
                $count = 0;
                foreach ($items as $item) {
                    if ($count >= $limit) break;

                    $title = $this->getNodeValue($item, 'title');
                    if (!$title) continue;

                    $title = html_entity_decode($title);
                    $link = $this->getLink($item);

                    // Check the original feed item, not the random slug, so the
                    // same article is not imported again on every scheduled run.
                    $isDuplicate = $link
                        ? BlogPost::where('source_url', $link)->exists()
                        : BlogPost::where('title', $title)
                            ->where('source_name', $source->name)
                            ->exists();

                    if ($isDuplicate) {
                        $skipped++;
                        continue;
                    }

                    $baseSlug = Str::slug($title) ?: 'post';
                    $slug = $baseSlug . '-' . Str::lower(Str::random(4));
                    while (BlogPost::where('slug', $slug)->exists()) {
                        $slug = $baseSlug . '-' . Str::lower(Str::random(4));
                    }

                    $description = $this->getNodeValue($item, 'description')
                        ?? $this->getNodeValue($item, 'summary')
                        ?? '';
                    $description = html_entity_decode(strip_tags($description));
                    $description = Str::limit($description, 500);

                    $pubDate = $this->getNodeValue($item, 'pubDate')
                        ?? $this->getNodeValue($item, 'published')
                        ?? $this->getNodeValue($item, 'updated');
                    $pubDate = $pubDate ? date('Y-m-d H:i:s', strtotime($pubDate)) : now();

                    $image = $this->extractImage($item);
                    $tags = $this->extractTags($item);

                    BlogPost::create([
                        'title' => $title,
                        'slug' => $slug,
                        'excerpt' => $description,
                        'content' => $description,
                        'author' => $source->name,
                        'author_role' => 'Health Source',
                        'category' => $source->category,
                        'image' => $image,
                        'source_url' => $link,
                        'source_name' => $source->name,
                        'read_time' => '3 min read',
                        'tags' => $tags,
                        'published' => true,
                        'is_auto_generated' => true,
                        'created_by' => User::query()->value('id'),
                        'created_at' => $pubDate,
                        'updated_at' => $pubDate,
                    ]);

                    $count++;
                    $imported++;
                }

                $this->info("  Imported {$count} new posts from {$source->name}");
            } catch (\Exception $e) {
                $this->error("  Error: {$e->getMessage()}");
            }
        }

        $this->info("Done. Imported: {$imported}, Skipped (duplicates): {$skipped}");
    }

    private function getNodeValue($item, string $name): ?string
    {
        if (isset($item->{$name})) {
            return (string) $item->{$name};
        }
        // Namespaced Dublin Core
        foreach ($item->children('dc', true) as $dcName => $dcValue) {
            if ($dcName === $name) {
                return (string) $dcValue;
            }
        }
        return null;
    }

    private function getLink($item): ?string
    {
        if (isset($item->link)) {
            $attrs = $item->link->attributes();
            if (isset($attrs['href'])) {
                return (string) $attrs['href'];
            }
            return (string) $item->link;
        }
        return null;
    }

    private function extractImage($item): ?string
    {
        // RSS <media:content> or <enclosure>
        foreach ($item->children('media', true) as $media) {
            if ($media->getName() === 'content' || $media->getName() === 'thumbnail') {
                $attrs = $media->attributes();
                if (isset($attrs['url'])) return (string) $attrs['url'];
            }
        }

        // RSS 2.0 <enclosure>
        if (isset($item->enclosure)) {
            $attrs = $item->enclosure->attributes();
            if (isset($attrs['url']) && str_starts_with((string) $attrs['type'], 'image/')) {
                return (string) $attrs['url'];
            }
        }

        // Atom <link rel="enclosure" type="image/">
        foreach ($item->link as $link) {
            $attrs = $link->attributes();
            if (isset($attrs['rel'], $attrs['type']) && (string) $attrs['rel'] === 'enclosure' && str_starts_with((string) $attrs['type'], 'image/')) {
                return (string) $attrs['href'];
            }
        }

        return null;
    }

    private function extractTags($item): array
    {
        $tags = [];

        // RSS 2.0 <category> elements
        if (isset($item->category)) {
            foreach ($item->category as $cat) {
                $tag = trim((string) $cat);
                if ($tag) $tags[] = Str::slug($tag);
            }
        }

        return array_slice(array_unique($tags), 0, 5);
    }
}
