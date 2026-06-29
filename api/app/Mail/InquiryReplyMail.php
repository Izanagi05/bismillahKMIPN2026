<?php

namespace App\Mail;

use App\Models\ProjectInquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class InquiryReplyMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
     public $inquiry;
    public $replyMessage;
   public function __construct(
        ProjectInquiry $inquiry,
        string $replyMessage
    ) {
        $this->inquiry = $inquiry;
        $this->replyMessage = $replyMessage;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Balasan Inquiry Project'
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.inquiry_reply',
            with: [
                'inquiry' => $this->inquiry,
                'replyMessage' => $this->replyMessage,
            ]
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
