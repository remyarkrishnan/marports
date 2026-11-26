<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Confirmed – MARPORTS GLOBAL 2027</title>
</head>
<body style="margin: 0; padding: 0; background-color: #070e1b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #334155;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #070e1b; padding: 30px 10px;">
        <tr>
            <td align="center">
                <!-- Main Container -->
                <table role="presentation" width="100%" max-width="620" cellspacing="0" cellpadding="0" border="0" style="max-width: 620px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
                    <!-- Header Banner -->
                    <tr>
                        <td style="background-color: #0A1E3F; padding: 40px 30px 30px 30px; text-align: center; border-bottom: 3px solid #D9A441;">
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <td align="center">
                                        <div style="display: inline-block; padding: 4px 14px; background: rgba(217, 164, 65, 0.15); border: 1px solid rgba(217, 164, 65, 0.4); border-radius: 20px; font-size: 11px; font-weight: 700; color: #F0D9A0; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 12px;">
                                            Official Confirmation
                                        </div>
                                        <h1 style="margin: 0; font-size: 26px; font-weight: 800; color: #ffffff; letter-spacing: 1px;">
                                            MARPORTS <span style="color: #E04E78;">GLOBAL</span> 2027
                                        </h1>
                                        <p style="margin: 6px 0 0 0; font-size: 13px; color: #F0D9A0; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;">
                                            Conference & Excellence Awards
                                        </p>
                                        <p style="margin: 4px 0 0 0; font-size: 12px; color: #94a3b8;">
                                            5th February 2027 • Taj Coromandel, Chennai, India
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Body Content -->
                    <tr>
                        <td style="padding: 35px 35px 25px 35px;">
                            <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 700; color: #0A1E3F;">
                                Dear {{ $registration->full_name }},
                            </h2>
                            <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #475569;">
                                @if(strtolower($registration->type) === 'sponsor' || strtolower($registration->type) === 'partner')
                                    Thank you for your inquiry regarding partnership and exhibition opportunities at <strong>MARPORTS GLOBAL 2027</strong>. Your interest has been recorded with our commercial secretariat.
                                @elseif(strtolower($registration->type) === 'awards')
                                    Thank you for submitting a candidate nomination for the <strong>MARPORTS GLOBAL 2027 Excellence Awards</strong>. Your entry has been recorded for secretariat screening.
                                @else
                                    Thank you for reserving your delegate pass for <strong>MARPORTS GLOBAL 2027</strong>. Your registration has been recorded successfully. An interactive calendar invitation (.ics) is attached to this email for your convenience.
                                @endif
                            </p>

                            <!-- Reference Badge Box -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-left: 4px solid #D9A441; border-radius: 8px; margin-bottom: 25px;">
                                <tr>
                                    <td style="padding: 16px 20px;">
                                        <div style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1px;">
                                            Registration Reference
                                        </div>
                                        <div style="font-size: 20px; font-weight: 800; color: #0A1E3F; margin-top: 4px;">
                                            Ref #{{ $refNumber }}
                                        </div>
                                    </td>
                                </tr>
                            </table>

                            <!-- Details Table -->
                            <h3 style="margin: 0 0 12px 0; font-size: 14px; font-weight: 700; color: #0A1E3F; text-transform: uppercase; letter-spacing: 0.5px;">
                                Submission Summary
                            </h3>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden; margin-bottom: 25px; font-size: 13px;">
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; width: 35%; border-bottom: 1px solid #E2E8F0;">Full Name</td>
                                    <td style="padding: 10px 14px; color: #0f172a; font-weight: 600; border-bottom: 1px solid #E2E8F0;">{{ $registration->full_name }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Organization / Port</td>
                                    <td style="padding: 10px 14px; color: #0f172a; font-weight: 600; border-bottom: 1px solid #E2E8F0;">{{ $registration->organization }}</td>
                                </tr>
                                @if(!empty($registration->designation))
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Job Title / Designation</td>
                                    <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #E2E8F0;">{{ $registration->designation }}</td>
                                </tr>
                                @endif
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Pass Tier / Inquiry</td>
                                    <td style="padding: 10px 14px; color: #0A1E3F; font-weight: 700; border-bottom: 1px solid #E2E8F0;">{{ $registration->pass_tier }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Work Email</td>
                                    <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #E2E8F0;">{{ $registration->email }}</td>
                                </tr>
                                @if(!empty($registration->phone))
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Contact Phone</td>
                                    <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #E2E8F0;">{{ $registration->phone }}</td>
                                </tr>
                                @endif
                                @if(!empty($registration->message))
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600;">Message / Notes</td>
                                    <td style="padding: 10px 14px; color: #475569;">{{ $registration->message }}</td>
                                </tr>
                                @endif
                            </table>

                            <!-- Event Details Card -->
                            <div style="background: linear-gradient(135deg, #0A1E3F 0%, #0E4B75 100%); border-radius: 12px; padding: 20px; color: #ffffff; margin-bottom: 25px;">
                                <div style="font-size: 11px; font-weight: 700; color: #F0D9A0; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">
                                    Summit Logistics & Venue
                                </div>
                                <div style="font-size: 14px; font-weight: 700; color: #ffffff; margin-bottom: 4px;">
                                    Taj Coromandel, Chennai
                                </div>
                                <div style="font-size: 12px; color: #cbd5e1; line-height: 1.5;">
                                    37, Mahatma Gandhi Rd, Tirumurthy Nagar, Nungambakkam, Chennai, Tamil Nadu 600034<br>
                                    <strong>Date:</strong> Friday, 5th February 2027<br>
                                    <strong>Time:</strong> 09:00 AM – 06:30 PM IST (IST UTC+5:30)
                                </div>
                            </div>

                            <!-- Next Steps -->
                            <h3 style="margin: 0 0 10px 0; font-size: 14px; font-weight: 700; color: #0A1E3F;">
                                What happens next?
                            </h3>
                            <ul style="margin: 0 0 25px 0; padding-left: 20px; font-size: 13px; line-height: 1.6; color: #475569;">
                                <li>Our secretariat team from <strong>E Hub Events</strong> will review your submission.</li>
                                <li>Official badge collection vouchers and digital entry barcodes will be issued closer to the event date.</li>
                                <li>If you require hotel stay assistance at Taj Coromandel at negotiated delegate rates, please reply directly to this email.</li>
                            </ul>

                            <!-- Contact Secretariat Box -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F1F5F9; border-radius: 8px; padding: 14px 18px; font-size: 12px; color: #475569;">
                                <tr>
                                    <td>
                                        <strong>Secretariat Inquiries:</strong><br>
                                        General & Partnerships: <a href="mailto:jayadev@marportsglobal.com" style="color: #0E4B75; text-decoration: underline;">jayadev@marportsglobal.com</a> | +91 9633958465<br>
                                        Awards Desk: <a href="mailto:awards@marportsglobal.com" style="color: #0E4B75; text-decoration: underline;">awards@marportsglobal.com</a><br>
                                        Organizer: E HUB EVENTS PRIVATE LIMITED (<a href="https://www.ehub.events" target="_blank" style="color: #0E4B75;">www.ehub.events</a>)
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #070e1b; padding: 25px; text-align: center; color: #94a3b8; font-size: 11px; line-height: 1.5;">
                            © 2027 MARPORTS GLOBAL. Organized by E Hub Events Private Limited.<br>
                            This email was sent to {{ $registration->email }} regarding your submission for MARPORTS GLOBAL 2027.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
