<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Support\MediaCompressor;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BlogPostController extends Controller
{
    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        $path = $request->file('image')->store('blog-images', 'public');
        MediaCompressor::compressImage(Storage::disk('public')->path($path));

        return response()->json([
            'url' => '/storage/' . $path,
        ]);
    }
    public function index(Request $request): JsonResponse
    {
        $query = BlogPost::query();

        if ($request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->whereRaw('MATCH(title, excerpt, content) AGAINST(? IN BOOLEAN MODE)', [$search . '*'])
                  ->orWhere('title', 'like', "%{$search}%")
                  ->orWhere('excerpt', 'like', "%{$search}%");
            });
        }

        if ($request->category) {
            $query->where('category', $request->category);
        }

        if ($request->source) {
            $query->where('source_name', $request->source);
        }

        if ($request->is_auto_generated !== null) {
            $query->where('is_auto_generated', filter_var($request->is_auto_generated, FILTER_VALIDATE_BOOLEAN));
        }

        if ($request->user()) {
            if ($request->published !== null) {
                $query->where('published', filter_var($request->published, FILTER_VALIDATE_BOOLEAN));
            }
        } else {
            $query->where('published', true);
        }

        $query->orderBy('created_at', 'desc');

        return response()->json($query->paginate($request->per_page ?? 50));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string',
            'content' => 'required|string',
            'author' => 'required|string|max:255',
            'author_role' => 'nullable|string|max:255',
            'category' => 'required|string|max:255',
            'image' => 'nullable|string',
            'read_time' => 'nullable|string|max:50',
            'tags' => 'nullable|array',
            'tags.*' => 'string',
            'published' => 'boolean',
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . Str::random(4);
        $validated['created_by'] = $request->user()->id;

        $post = BlogPost::create($validated);

        return response()->json($post, 201);
    }

    public function show(BlogPost $blogPost): JsonResponse
    {
        return response()->json($blogPost->load('authorUser'));
    }

    public function showBySlug(string $slug): JsonResponse
    {
        $post = BlogPost::where('slug', $slug)->firstOrFail();
        return response()->json($post);
    }

    public function update(Request $request, BlogPost $blogPost): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'string|max:255',
            'excerpt' => 'nullable|string',
            'content' => 'string',
            'author' => 'string|max:255',
            'author_role' => 'nullable|string|max:255',
            'category' => 'string|max:255',
            'image' => 'nullable|string',
            'read_time' => 'nullable|string|max:50',
            'tags' => 'nullable|array',
            'tags.*' => 'string',
            'published' => 'boolean',
        ]);

        if (isset($validated['title']) && $validated['title'] !== $blogPost->title) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . Str::random(4);
        }

        $blogPost->update($validated);

        return response()->json($blogPost);
    }

    public function destroy(BlogPost $blogPost): JsonResponse
    {
        $blogPost->delete();
        return response()->json(['message' => 'Blog post deleted']);
    }

    public function categories(): JsonResponse
    {
        $categories = BlogPost::select('category')
            ->distinct()
            ->orderBy('category')
            ->pluck('category');

        return response()->json($categories);
    }
}
