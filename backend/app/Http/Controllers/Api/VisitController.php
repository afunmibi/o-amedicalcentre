<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactInquiry;
use App\Models\Visit;
use App\Support\Tracking;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class VisitController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'page'     => 'required|string|max:255',
            'referrer' => 'nullable|string|max:2048',
        ]);

        if (Tracking::isBot((string) $request->userAgent())) {
            return response()->json(['message' => 'ok']);
        }

        $page = $validated['page'];

        if (str_starts_with($page, '/dashboard') || $page === '/login') {
            return response()->json(['message' => 'ok']);
        }

        $geo     = Tracking::geoOf($request);
        $referrer = $validated['referrer'] ?? null;

        Visit::create([
            'page'            => str_starts_with($page, '/') ? $page : '/' . $page,
            'referrer'        => $referrer,
            'referrer_domain' => Tracking::domainOf($referrer),
            'source'          => Tracking::sourceOf($referrer),
            'ip'              => Tracking::ipOf($request),
            'country'         => $geo['country'],
            'city'            => $geo['city'],
            'user_agent'      => mb_substr((string) $request->userAgent(), 0, 255),
            'device'          => Tracking::deviceOf((string) $request->userAgent()),
        ]);

        return response()->json(['message' => 'ok']);
    }

    public function summary(Request $request): JsonResponse
    {
        $days = max(1, min((int) $request->query('days', 30), 90));
        $start = Carbon::now()->subDays($days);
        $today = Carbon::today();

        $baseVisits = fn () => Visit::where('created_at', '>=', $start);
        $baseContacts = fn () => ContactInquiry::where('created_at', '>=', $start);

        $bySource = (clone $baseVisits)()
            ->selectRaw('CASE WHEN source IS NULL OR source = "" THEN "direct" ELSE source END as source, COUNT(*) as total')
            ->groupBy('source')
            ->orderByDesc('total')
            ->get()
            ->pluck('total', 'source')
            ->map(fn (int $total, string $source) => ['source' => $source, 'total' => $total])
            ->values();

        $byPage = (clone $baseVisits)()
            ->selectRaw('page, COUNT(*) as total')
            ->groupBy('page')
            ->orderByDesc('total')
            ->limit(10)
            ->get();

        $byCountry = (clone $baseVisits)()
            ->whereNotNull('country')
            ->selectRaw('country, COUNT(*) as total')
            ->groupBy('country')
            ->orderByDesc('total')
            ->get();

        $recentVisits = (clone $baseVisits)()
            ->latest()
            ->limit(20)
            ->get(['page','source','referrer_domain','country','city','device','created_at']);

        $recentContacts = (clone $baseContacts)()
            ->latest()
            ->limit(10)
            ->get(['name','email','subject','source','referrer_domain','country','city','created_at']);

        return response()->json([
            'period_days'    => $days,
            'totals'         => [
                'visits'           => Visit::count(),
                'visits_period'    => (clone $baseVisits)()->count(),
                'visits_today'     => Visit::whereDate('created_at', $today)->count(),
                'contacts'         => ContactInquiry::count(),
                'contacts_period'  => (clone $baseContacts)()->count(),
                'contacts_today'   => ContactInquiry::whereDate('created_at', $today)->count(),
            ],
            'by_source'      => $bySource,
            'by_page'        => $byPage,
            'by_country'     => $byCountry,
            'recent_visits'  => $recentVisits,
            'recent_contacts'=> $recentContacts,
        ]);
    }
}