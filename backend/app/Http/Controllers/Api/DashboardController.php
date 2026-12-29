<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\BlogPost;
use App\Models\CommunityService;
use App\Models\ContactInquiry;
use App\Models\MedicalRecord;
use App\Models\Patient;
use App\Models\ServicePrice;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats(Request $request): JsonResponse
    {
        $user = $request->user();
        $today = Carbon::today();

        $data = [];

        if ($user->isAdmin()) {
            $totalAppointmentsToday = Appointment::whereDate('appointment_date', $today)->count();
            $totalPatients = Patient::count();
            $patientsToday = Patient::whereDate('created_at', $today)->count();
            $totalDoctors = User::doctors()->count();
            $totalStaff = User::count();

            $todayApts = Appointment::whereDate('appointment_date', $today);

            $data = [
                'total_patients' => $totalPatients,
                'patients_today' => $patientsToday,
                'total_appointments_today' => $totalAppointmentsToday,
                'total_doctors' => $totalDoctors,
                'total_staff' => $totalStaff,
                'total_prescriptions' => MedicalRecord::whereNotNull('prescription')->count(),
                'total_lab_tests' => MedicalRecord::whereNotNull('lab_results')->count(),
                'appointments_by_status' => [
                    'scheduled' => (clone $todayApts)->where('status', 'scheduled')->count(),
                    'checked-in' => (clone $todayApts)->where('status', 'checked-in')->count(),
                    'waiting' => (clone $todayApts)->where('status', 'waiting')->count(),
                    'completed' => (clone $todayApts)->where('status', 'completed')->count(),
                    'prescribed' => (clone $todayApts)->where('status', 'prescribed')->count(),
                    'dispensed' => (clone $todayApts)->where('status', 'dispensed')->count(),
                    'settled' => (clone $todayApts)->where('status', 'settled')->count(),
                ],
                'finance' => [
                    'total_service_prices' => ServicePrice::count(),
                    'prescribed' => Appointment::where('status', 'prescribed')->count(),
                    'dispensed' => Appointment::where('status', 'dispensed')->count(),
                    'settled' => Appointment::where('status', 'settled')->count(),
                ],
                'content' => [
                    'blog_posts' => BlogPost::count(),
                    'community_services' => CommunityService::count(),
                    'contact_inquiries' => ContactInquiry::count(),
                ],
            ];
        } elseif ($user->isDoctor()) {
            $data = [
                'my_patients' => Patient::whereHas('appointments', fn($q) => $q->where('doctor_id', $user->id))->count(),
                'appointments_today' => Appointment::where('doctor_id', $user->id)->whereDate('appointment_date', $today)->count(),
                'pending_reports' => MedicalRecord::where('doctor_id', $user->id)->whereNull('diagnosis')->count(),
                'consultations_week' => Appointment::where('doctor_id', $user->id)
                    ->whereBetween('appointment_date', [Carbon::now()->startOfWeek(), Carbon::now()->endOfWeek()])
                    ->count(),
            ];
        } elseif ($user->isNurse()) {
            $data = [
                'patients_today' => Appointment::whereDate('appointment_date', $today)->count(),
                'vitals_due' => Appointment::whereDate('appointment_date', $today)->where('status', 'checked-in')->count(),
                'medications_due' => Appointment::whereDate('appointment_date', $today)->whereIn('status', ['checked-in', 'waiting'])->count(),
                'appointments_by_status' => [
                    'checked-in' => Appointment::whereDate('appointment_date', $today)->where('status', 'checked-in')->count(),
                ],
            ];
        }

        return response()->json($data);
    }

    public function todayAppointments(Request $request): JsonResponse
    {
        $query = Appointment::with(['patient', 'doctor', 'department'])
            ->whereDate('appointment_date', Carbon::today());

        $user = $request->user();
        if ($user->isDoctor()) {
            $query->where('doctor_id', $user->id);
        }

        return response()->json($query->orderBy('appointment_time')->get());
    }

    public function recentPatients(Request $request): JsonResponse
    {
        $patients = Patient::with('createdBy')
            ->latest()
            ->take(10)
            ->get();

        return response()->json($patients);
    }
}
