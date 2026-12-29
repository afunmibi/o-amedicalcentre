<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DoctorController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = User::doctors()->withCount(['appointments', 'medicalRecords']);

        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('specialization', 'like', "%{$request->search}%");
            });
        }

        return response()->json($query->paginate(20));
    }

    public function show(User $doctor): JsonResponse
    {
        if (!$doctor->isDoctor()) {
            return response()->json(['message' => 'Not a doctor'], 404);
        }

        return response()->json(
            $doctor->loadCount(['appointments', 'medicalRecords'])
                   ->load(['appointments.patient', 'medicalRecords.patient'])
        );
    }

    public function available(Request $request): JsonResponse
    {
        $date = $request->date ?? now()->toDateString();
        
        $doctors = User::doctors()
            ->where('is_active', true)
            ->withCount(['appointments' => function ($q) use ($date) {
                $q->whereDate('appointment_date', $date)
                  ->whereNotIn('status', ['cancelled', 'completed']);
            }])
            ->get()
            ->map(function ($doctor) {
                $doctor->available_slots = 16 - $doctor->appointments_count;
                return $doctor;
            });

        return response()->json($doctors);
    }
}
