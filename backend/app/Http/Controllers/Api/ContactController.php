<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactInquiry;
use App\Support\Tracking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'              => 'required|string|max:255',
            'email'             => 'required|email|max:255',
            'phone'             => 'nullable|string|max:20',
            'subject'           => 'required|string|max:255',
            'message'           => 'required|string',
            'preferred_contact' => 'nullable|string|in:whatsapp,email',
            'page'              => 'nullable|string|max:255',
            'referrer'          => 'nullable|string|max:2048',
        ]);

        $referrer = $validated['referrer'] ?? null;

        $geo = Tracking::geoOf($request);

        $validated['referrer'] = $referrer;
        $validated['referrer_domain'] = Tracking::domainOf($referrer);
        $validated['source'] = Tracking::sourceOf($referrer);
        $validated['ip'] = Tracking::ipOf($request);
        $validated['country'] = $geo['country'];
        $validated['city'] = $geo['city'];
        $validated['device'] = Tracking::deviceOf((string) $request->userAgent());

        $inquiry = ContactInquiry::create($validated);

        try {
            $location = collect([$validated['city'], $validated['country']])->filter()->implode(', ');
            $sourceText = $validated['source'] !== 'direct'
                ? "Referrer: {$validated['source']}" . ($location ? " ({$location})" : '')
                : ($location ? "Direct ({$location})" : 'Direct');

            Mail::raw(
                "New Contact Inquiry\n\n" .
                "Name: {$inquiry->name}\n" .
                "Email: {$inquiry->email}\n" .
                "Phone: {$inquiry->phone}\n" .
                "Subject: {$inquiry->subject}\n" .
                "Preferred Contact: {$inquiry->preferred_contact}\n\n" .
                "Source: {$sourceText}\n" .
                "Page: {$validated['page']}\n\n" .
                "Message:\n{$inquiry->message}",
                function ($message) {
                    $message->to('info@oandamedicalcentre.com')
                            ->subject('New Contact Inquiry - O&A Medical Centre');
                }
            );
        } catch (\Exception $e) {
            // Email sending is optional; inquiry is already saved
        }

        return response()->json([
            'message' => 'Your message has been sent. We will get back to you soon.',
            'data'    => $inquiry,
        ], 201);
    }
}
