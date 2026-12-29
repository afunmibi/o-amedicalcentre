<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogImportSource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BlogImportSourceController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(BlogImportSource::orderBy('name')->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'feed_url' => 'required|url|max:500',
            'site_url' => 'nullable|url|max:500',
            'category' => 'required|string|max:255',
            'active' => 'boolean',
            'max_per_import' => 'integer|min:1|max:50',
        ]);

        $source = BlogImportSource::create($validated);
        return response()->json($source, 201);
    }

    public function show(BlogImportSource $blogImportSource): JsonResponse
    {
        return response()->json($blogImportSource);
    }

    public function update(Request $request, BlogImportSource $blogImportSource): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'string|max:255',
            'feed_url' => 'url|max:500',
            'site_url' => 'nullable|url|max:500',
            'category' => 'string|max:255',
            'active' => 'boolean',
            'max_per_import' => 'integer|min:1|max:50',
        ]);

        $blogImportSource->update($validated);
        return response()->json($blogImportSource);
    }

    public function destroy(BlogImportSource $blogImportSource): JsonResponse
    {
        $blogImportSource->delete();
        return response()->json(['message' => 'Source deleted']);
    }
}
