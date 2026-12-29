<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Jobs\CompressVideo;
use App\Models\CommunityService;
use App\Support\MediaCompressor;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CommunityServiceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = CommunityService::query();

        if ($request->search) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->category) {
            $query->where('category', $request->category);
        }

        if (!$request->user()) {
            $query->where('published', true);
        } elseif ($request->published !== null) {
            $query->where('published', filter_var($request->published, FILTER_VALIDATE_BOOLEAN));
        }

        $query->orderBy('sort_order')->orderBy('created_at', 'desc');

        return response()->json($query->paginate($request->per_page ?? 50));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'nullable|string|max:255',
            'image' => 'nullable|string|max:2000',
            'gallery_images' => 'nullable|array',
            'gallery_images.*' => 'nullable|string|max:2000',
            'gallery_videos' => 'nullable|array',
            'gallery_videos.*' => 'nullable|string|max:2000',
            'date' => 'nullable|string|max:50',
            'location' => 'nullable|string|max:255',
            'sort_order' => 'nullable|integer',
            'published' => 'boolean',
        ]);

        $validated['sort_order'] ??= 0;
        $validated['gallery_images'] ??= [];
        $validated['gallery_videos'] ??= [];

        $service = CommunityService::create($validated);

        return response()->json($service, 201);
    }

    public function show(Request $request, CommunityService $communityService): JsonResponse
    {
        if (! $communityService->published && ! $request->user()) {
            abort(404);
        }

        return response()->json($communityService);
    }

    public function update(Request $request, CommunityService $communityService): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'string|max:255',
            'description' => 'nullable|string',
            'category' => 'nullable|string|max:255',
            'image' => 'nullable|string|max:2000',
            'gallery_images' => 'nullable|array',
            'gallery_images.*' => 'nullable|string|max:2000',
            'gallery_videos' => 'nullable|array',
            'gallery_videos.*' => 'nullable|string|max:2000',
            'date' => 'nullable|string|max:50',
            'location' => 'nullable|string|max:255',
            'sort_order' => 'nullable|integer',
            'published' => 'boolean',
        ]);

        $validated['gallery_images'] ??= $communityService->gallery_images;
        $validated['gallery_videos'] ??= $communityService->gallery_videos;

        $communityService->update($validated);

        return response()->json($communityService);
    }

    public function destroy(CommunityService $communityService): JsonResponse
    {
        $communityService->delete();
        return response()->json(['message' => 'Community service deleted']);
    }

    public function categories(): JsonResponse
    {
        $categories = CommunityService::select('category')
            ->distinct()
            ->orderBy('category')
            ->pluck('category');

        return response()->json($categories);
    }

    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);

        $path = $request->file('image')->store('community-services', 'public');
        MediaCompressor::compressImage(Storage::disk('public')->path($path));

        return response()->json([
            'url' => '/storage/' . $path,
        ]);
    }

    public function uploadGalleryImages(Request $request): JsonResponse
    {
        $request->validate([
            'images' => 'required|array|min:1|max:30',
            'images.*' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);

        $urls = [];

        foreach ($request->file('images') as $file) {
            $path = $file->store('community-services/gallery', 'public');
            MediaCompressor::compressImage(Storage::disk('public')->path($path));
            $urls[] = '/storage/' . $path;
        }

        return response()->json(['urls' => $urls], 201);
    }

    public function uploadVideos(Request $request): JsonResponse
    {
        $request->validate([
            'videos' => 'required|array|min:1|max:10',
            'videos.*' => 'required|file|mimes:mp4,mov,avi,webm|max:512000',
        ]);

        $urls = [];

        foreach ($request->file('videos') as $file) {
            $path = $file->store('community-services/videos', 'public');
            // Transcode in the background so the dashboard request
            // returns immediately. Requires a queue worker (see DEPLOYMENT.md).
            CompressVideo::dispatch($path);
            $urls[] = '/storage/' . $path;
        }

        return response()->json(['urls' => $urls], 201);
    }
}
