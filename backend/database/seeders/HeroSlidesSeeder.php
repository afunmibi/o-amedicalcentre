<?php

namespace Database\Seeders;

use App\Models\SiteContent;
use Illuminate\Database\Seeder;

/**
 * Ensures the home-page carousel points at the images that actually ship
 * in public/images/caroysel.
 *
 * Safe to run on an existing site: it only replaces the slides when they
 * are empty or still point at the old /images/hero-1.jpg / hero-2.jpg
 * placeholders. Customised slides are left untouched.
 */
class HeroSlidesSeeder extends Seeder
{
    private const IMAGES = [
        'badge_carousel.jpeg',
        'compound_of_the_hospital.webp',
        'emergency_unit.webp',
        'front_of_the_hospital.webp',
        'Front_view.webp',
        'Front_view2.webp',
        'hospital_compound.webp',
        'Nursing_on_duty.webp',
        'one_of_our+wards.webp',
        'One_of_the_buildings.webp',
        'sectional_view.webp',
        'sign_post.webp',
        'surgical_lab.jpeg',
        'surgical_lab2.jpeg',
        'ward.webp',
    ];

    public function run(): void
    {
        $slides = array_map(
            fn (string $file): array => [
                'image' => '/images/caroysel/'.$file,
                'title' => '',
                'subtitle' => '',
            ],
            self::IMAGES
        );

        $row = SiteContent::firstOrNew(['section' => 'hero']);
        $content = $row->content ?? [];
        $existing = $content['slides'] ?? [];

        $placeholders = ['/images/hero-1.jpg', '/images/hero-2.jpg'];

        $onlyPlaceholders = empty($existing)
            || collect($existing)->every(
                fn ($slide) => in_array($slide['image'] ?? '', $placeholders, true)
            );

        if (! $onlyPlaceholders) {
            $this->command?->info('Hero slides already customised; left unchanged.');

            return;
        }

        $content['slides'] = $slides;
        $row->content = $content;
        $row->save();

        $this->command?->info('Hero slides set to '.count($slides).' caroysel images.');
    }
}
