<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ServicePrice;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ServicePriceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = ServicePrice::orderBy('name');

        if ($request->search) {
            $q = $request->search;
            $query->where(function ($w) use ($q) {
                $w->where('name', 'like', "%{$q}%")
                  ->orWhere('service_key', 'like', "%{$q}%");
            });
        }

        if ($request->category) {
            $query->where('category', $request->category);
        }

        return response()->json($query->get());
    }

    public function update(Request $request, $id): JsonResponse
    {
        $validated = $request->validate([
            'price' => 'required|string|max:255',
        ]);

        $price = ServicePrice::findOrFail($id);
        $price->update($validated);

        return response()->json($price);
    }

    public function bulkImport(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:csv,txt,xlsx|max:2048',
        ]);

        $imported = 0;
        $skipped = 0;

        $file = $request->file('file');
        $handle = fopen($file->getPathname(), 'r');
        $header = fgetcsv($handle);

        $expected = ['name', 'price', 'category', 'service_key'];
        if (!$header || count(array_intersect($header, $expected)) < 2) {
            fclose($handle);
            return response()->json(['message' => 'Invalid CSV format. Required columns: name, price, category, service_key'], 422);
        }

        while (($row = fgetcsv($handle)) !== false) {
            $data = array_combine($header, $row);
            $name = trim($data['name'] ?? '');
            $price = trim($data['price'] ?? '');
            $category = trim($data['category'] ?? 'service');
            $serviceKey = trim($data['service_key'] ?? Str::slug($name));

            if (empty($name) || empty($price)) {
                $skipped++;
                continue;
            }

            ServicePrice::updateOrCreate(
                ['service_key' => $serviceKey],
                ['name' => $name, 'price' => $price, 'category' => $category]
            );
            $imported++;
        }

        fclose($handle);

        return response()->json([
            'message' => "Import complete: {$imported} imported, {$skipped} skipped",
            'imported' => $imported,
            'skipped' => $skipped,
        ]);
    }

    public function downloadTemplate(): JsonResponse
    {
        $headers = ['name', 'price', 'category', 'service_key'];
        $sample = [
            ['name' => 'Example Drug', 'price' => '₦1,500', 'category' => 'drug', 'service_key' => 'example-drug'],
            ['name' => 'Example Service', 'price' => '₦10,000', 'category' => 'service', 'service_key' => 'example-service'],
        ];

        $callback = function () use ($headers, $sample) {
            $f = fopen('php://output', 'w');
            fputcsv($f, $headers);
            foreach ($sample as $row) {
                fputcsv($f, array_values($row));
            }
            fclose($f);
        };

        return response()->stream($callback, 200, [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="price-list-template.csv"',
        ]);
    }
}
