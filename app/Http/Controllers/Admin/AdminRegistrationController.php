<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\RegistrationReceivedMail;
use App\Mail\RegistrationStatusUpdatedMail;
use App\Models\Registration;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminRegistrationController extends Controller
{
    public function index(Request $request): Response
    {
        return $this->renderList($request, $request->query('type', 'all'));
    }

    public function delegates(Request $request): Response
    {
        return $this->renderList($request, 'delegate');
    }

    public function partners(Request $request): Response
    {
        return $this->renderList($request, 'partner');
    }

    public function awards(Request $request): Response
    {
        return $this->renderList($request, 'awards');
    }

    protected function renderList(Request $request, string $type = 'all'): Response
    {
        $statusFilter = $request->query('status', 'all');
        $search = $request->query('search', '');
        $sort = $request->query('sort', 'newest');

        $query = Registration::query();

        // Filter by category type
        if ($type === 'delegate') {
            $query->where(function ($q) {
                $q->whereIn('type', ['delegate', 'speaker'])->orWhereNull('type');
            });
        } elseif ($type === 'partner') {
            $query->whereIn('type', ['partner', 'sponsor']);
        } elseif ($type === 'awards') {
            $query->whereIn('type', ['awards', 'award']);
        }

        if ($statusFilter && $statusFilter !== 'all') {
            $query->where('status', $statusFilter);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('full_name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('organization', 'like', "%{$search}%")
                    ->orWhere('designation', 'like', "%{$search}%")
                    ->orWhere('pass_tier', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        if ($sort === 'oldest') {
            $query->orderBy('created_at', 'asc');
        } else {
            $query->orderBy('created_at', 'desc');
        }

        $registrations = $query->paginate(25)->withQueryString();

        // Scoped base query for status counts of the active category
        $metricsBase = Registration::query();
        if ($type === 'delegate') {
            $metricsBase->where(function ($q) {
                $q->whereIn('type', ['delegate', 'speaker'])->orWhereNull('type');
            });
        } elseif ($type === 'partner') {
            $metricsBase->whereIn('type', ['partner', 'sponsor']);
        } elseif ($type === 'awards') {
            $metricsBase->whereIn('type', ['awards', 'award']);
        }

        $metrics = [
            'total' => (clone $metricsBase)->count(),
            'pending' => (clone $metricsBase)->where('status', 'pending')->count(),
            'approved' => (clone $metricsBase)->where('status', 'approved')->count(),
            'rejected' => (clone $metricsBase)->where('status', 'rejected')->count(),
            'unique_orgs' => (clone $metricsBase)->distinct('organization')->count('organization'),
            'with_phone' => (clone $metricsBase)->whereNotNull('phone')->where('phone', '!=', '')->count(),
            'with_notes' => (clone $metricsBase)->whereNotNull('message')->where('message', '!=', '')->count(),
            'count_delegates' => Registration::where(function ($q) {
                $q->whereIn('type', ['delegate', 'speaker'])->orWhereNull('type');
            })->count(),
            'count_partners' => Registration::whereIn('type', ['partner', 'sponsor'])->count(),
            'count_awards' => Registration::whereIn('type', ['awards', 'award'])->count(),
            'count_all' => Registration::count(),
        ];

        return Inertia::render('Admin/Registrations', [
            'registrations' => $registrations,
            'metrics' => $metrics,
            'currentType' => $type,
            'filters' => [
                'status' => $statusFilter,
                'search' => $search,
                'sort' => $sort,
                'type' => $type,
            ],
        ]);
    }

    public function updateStatus(Request $request, Registration $registration)
    {
        if (! in_array($registration->type, ['delegate', 'speaker', null], true)) {
            return back()->with('error', 'Only delegate registrations support accept or reject status updates.');
        }

        $validated = $request->validate([
            'status' => ['required', 'string', 'in:pending,approved,rejected'],
        ]);

        $previousStatus = $registration->status;
        $registration->update([
            'status' => $validated['status'],
        ]);

        $emailSent = false;
        $emailError = null;

        if ($previousStatus !== $validated['status'] && in_array($validated['status'], ['approved', 'rejected'])) {
            try {
                Mail::to($registration->email)->send(new RegistrationStatusUpdatedMail($registration, $validated['status']));
                $emailSent = true;
            } catch (\Throwable $e) {
                $emailError = $e->getMessage();
                Log::error('Failed to dispatch status update email: '.$e->getMessage(), [
                    'registration_id' => $registration->id,
                    'status' => $validated['status'],
                ]);
            }
        }

        if ($emailSent) {
            $action = $validated['status'] === 'approved' ? 'approved' : 'declined';

            return back()->with('success', "Registration {$action} successfully. Notification email sent to {$registration->email}.");
        }

        if ($emailError) {
            return back()->with('error', "Status updated to {$validated['status']}, but email delivery failed: {$emailError}");
        }

        return back()->with('success', "Registration status updated to {$validated['status']}.");
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'organization' => ['required', 'string', 'max:255'],
            'designation' => ['nullable', 'string', 'max:255'],
            'industry' => ['nullable', 'string', 'max:255'],
            'pass_tier' => ['required', 'string', 'max:255'],
            'status' => ['required', 'string', 'in:pending,approved,rejected'],
            'type' => ['nullable', 'string', 'max:50'],
            'message' => ['nullable', 'string'],
        ]);

        $registration = Registration::create([
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'organization' => $validated['organization'],
            'designation' => $validated['designation'] ?? null,
            'industry' => $validated['industry'] ?? null,
            'pass_tier' => $validated['pass_tier'],
            'status' => $validated['status'],
            'type' => $validated['type'] ?? 'delegate',
            'message' => $validated['message'] ?? null,
        ]);

        try {
            if ($registration->status === 'approved') {
                Mail::to($registration->email)->send(new RegistrationStatusUpdatedMail($registration, 'approved'));
            } else {
                Mail::to($registration->email)->send(new RegistrationReceivedMail($registration));
            }
        } catch (\Throwable $e) {
            Log::error('Failed to dispatch manual registration email: '.$e->getMessage(), [
                'registration_id' => $registration->id,
            ]);
        }

        return back()->with('success', 'New registration created successfully.');
    }

    public function destroy(Registration $registration)
    {
        $registration->delete();

        return back()->with('success', 'Registration record deleted successfully.');
    }

    public function export(Request $request): StreamedResponse
    {
        $statusFilter = $request->query('status', 'all');
        $search = $request->query('search', '');
        $type = $request->query('type', 'all');

        $query = Registration::query();

        if ($type === 'delegate') {
            $query->where(function ($q) {
                $q->whereIn('type', ['delegate', 'speaker'])->orWhereNull('type');
            });
        } elseif ($type === 'partner') {
            $query->whereIn('type', ['partner', 'sponsor']);
        } elseif ($type === 'awards') {
            $query->whereIn('type', ['awards', 'award']);
        }

        if ($statusFilter && $statusFilter !== 'all') {
            $query->where('status', $statusFilter);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('full_name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('organization', 'like', "%{$search}%");
            });
        }

        $registrations = $query->orderBy('created_at', 'desc')->get();
        $filenamePrefix = in_array($type, ['delegate', 'partner', 'awards']) ? "_{$type}s" : '';

        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="marports'.$filenamePrefix.'_registrations_'.date('Y-m-d_His').'.csv"',
            'Pragma' => 'no-cache',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Expires' => '0',
        ];

        $callback = function () use ($registrations) {
            $file = fopen('php://output', 'w');
            // Add UTF-8 BOM for Excel compatibility
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($file, [
                'ID',
                'Submission Date',
                'Full Name',
                'Email',
                'Phone',
                'Organization',
                'Designation',
                'Industry',
                'Pass Tier',
                'Type',
                'Status',
                'Message / Notes',
            ]);

            foreach ($registrations as $reg) {
                fputcsv($file, [
                    $reg->id,
                    $reg->created_at ? $reg->created_at->format('Y-m-d H:i:s') : '',
                    $reg->full_name,
                    $reg->email,
                    $reg->phone,
                    $reg->organization,
                    $reg->designation,
                    $reg->industry,
                    $reg->pass_tier,
                    $reg->type,
                    ucfirst($reg->status),
                    $reg->message,
                ]);
            }

            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}
