<?php

namespace App\Mail;

use App\Models\Registration;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class RegistrationStatusUpdatedMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(
        public Registration $registration,
        public string $status
    ) {}

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $ref = str_pad((string) $this->registration->id, 5, '0', STR_PAD_LEFT);

        $subject = ($this->status === 'approved')
            ? "Official Delegate Pass Approved – MARPORTS GLOBAL 2027 [Ref #{$ref}]"
            : "Registration Status Update – MARPORTS GLOBAL 2027 [Ref #{$ref}]";

        return new Envelope(
            subject: $subject,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.registration-status-updated',
            with: [
                'registration' => $this->registration,
                'status' => $this->status,
                'refNumber' => str_pad((string) $this->registration->id, 5, '0', STR_PAD_LEFT),
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, Attachment>
     */
    public function attachments(): array
    {
        if ($this->status === 'approved') {
            return [
                Attachment::fromData(fn () => $this->generateIcs(), 'marports-global-2027.ics')
                    ->withMime('text/calendar; charset=UTF-8; method=REQUEST'),
            ];
        }

        return [];
    }

    /**
     * Generate an .ics calendar invitation string.
     */
    protected function generateIcs(): string
    {
        $ref = str_pad((string) $this->registration->id, 5, '0', STR_PAD_LEFT);
        $summary = 'MARPORTS GLOBAL 2027 – Conference & Excellence Awards';
        $location = 'Taj Coromandel, Nungambakkam, Chennai, Tamil Nadu, India';
        $description = "MARPORTS GLOBAL 2027 Conference & Excellence Awards\\nDelegate: {$this->registration->full_name}\\nPass Tier: {$this->registration->pass_tier}\\nReference: Ref #{$ref}\\nVenue: Taj Coromandel, Chennai\\nStatus: Confirmed & Approved\\nOrganized by E HUB EVENTS PRIVATE LIMITED";

        $dtStart = '20270205T033000Z'; // 09:00 AM IST in UTC
        $dtEnd = '20270205T130000Z';   // 06:30 PM IST in UTC
        $dtStamp = gmdate('Ymd\THis\Z');
        $uid = "marports-pass-{$this->registration->id}-{$dtStamp}@marportsglobal.com";

        return "BEGIN:VCALENDAR\r\n"
            ."VERSION:2.0\r\n"
            ."PRODID:-//E Hub Events//MARPORTS GLOBAL 2027//EN\r\n"
            ."CALSCALE:GREGORIAN\r\n"
            ."METHOD:REQUEST\r\n"
            ."BEGIN:VEVENT\r\n"
            ."UID:{$uid}\r\n"
            ."DTSTAMP:{$dtStamp}\r\n"
            ."DTSTART:{$dtStart}\r\n"
            ."DTEND:{$dtEnd}\r\n"
            ."SUMMARY:{$summary}\r\n"
            ."DESCRIPTION:{$description}\r\n"
            ."LOCATION:{$location}\r\n"
            ."STATUS:CONFIRMED\r\n"
            ."ORGANIZER;CN=\"MARPORTS GLOBAL 2027\":mailto:registrationsmarportsglobal@gmail.com\r\n"
            ."END:VEVENT\r\n"
            ."END:VCALENDAR\r\n";
    }
}
