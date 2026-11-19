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
        return [];
    }
}
