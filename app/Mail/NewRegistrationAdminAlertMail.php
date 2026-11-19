<?php

namespace App\Mail;

use App\Models\Registration;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewRegistrationAdminAlertMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(public Registration $registration) {}

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $ref = str_pad((string) $this->registration->id, 5, '0', STR_PAD_LEFT);
        $typeTag = match (strtolower($this->registration->type ?? 'delegate')) {
            'sponsor' => '[SPONSORSHIP LEAD]',
            'awards' => '[AWARDS NOMINATION]',
            default => '[NEW DELEGATE]',
        };

        $subject = "{$typeTag} Ref #{$ref}: {$this->registration->full_name} ({$this->registration->organization})";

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
            view: 'emails.admin-registration-alert',
            with: [
                'registration' => $this->registration,
                'refNumber' => str_pad((string) $this->registration->id, 5, '0', STR_PAD_LEFT),
                'cmsUrl' => url('/cms/registrations'),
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
        return [];
    }
}
