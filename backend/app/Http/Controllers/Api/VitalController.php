<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vital;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class VitalController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Vital::with(['patient', 'appointment', 'recorder']);

        if ($request->appointment_id) {
            $query->where('appointment_id', $request->appointment_id);
        }

        if ($request->patient_id) {
            $query->where('patient_id', $request->patient_id);
        }

        return response()->json($query->latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'appointment_id' => 'required|exists:appointments,id',
            'patient_id' => 'required|exists:patients,id',
            'blood_pressure' => 'nullable|string|max:20',
            'temperature' => 'nullable|string|max:20',
            'pulse' => 'nullable|string|max:20',
            'respiration' => 'nullable|string|max:20',
            'oxygen_saturation' => 'nullable|string|max:20',
            'weight' => 'nullable|string|max:20',
            'height' => 'nullable|string|max:20',
            'notes' => 'nullable|string',
        ]);

        $validated['recorded_by'] = $request->user()->id;

        $vital = Vital::create($validated);

        return response()->json($vital->load(['patient', 'recorder']), 201);
    }

    public function show(Vital $vital): JsonResponse
    {
        return response()->json($vital->load(['patient', 'appointment', 'recorder']));
    }
}
