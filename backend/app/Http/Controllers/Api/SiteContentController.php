<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteContent;
use App\Support\MediaCompressor;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SiteContentController extends Controller
{
    public function index(): JsonResponse
    {
        $contents = SiteContent::all()->pluck('content', 'section');
        return response()->json($contents);
    }

    public function update(Request $request, string $section): JsonResponse
    {
        $request->validate([
            'content' => 'required',
        ]);

        $siteContent = SiteContent::updateOrCreate(
            ['section' => $section],
            ['content' => $request->content]
        );

        return response()->json($siteContent);
    }

    /**
     * Upload an image for the hero carousel (or other site content).
     * The file is resized/re-encoded before it is stored.
     */
    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $path = $request->file('image')->store('site-images', 'public');
        MediaCompressor::compressImage(Storage::disk('public')->path($path));

        return response()->json([
            'url' => '/storage/'.$path,
        ]);
    }
}
