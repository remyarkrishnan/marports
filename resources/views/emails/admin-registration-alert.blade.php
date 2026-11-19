<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Submission Alert – MARPORTS GLOBAL 2027</title>
</head>
<body style="margin: 0; padding: 0; background-color: #070e1b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #334155;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #070e1b; padding: 30px 10px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" max-width="620" cellspacing="0" cellpadding="0" border="0" style="max-width: 620px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
                    <!-- Header -->
                    <tr>
                        <td style="background-color: #0A1E3F; padding: 30px; text-align: left; border-bottom: 3px solid #22C55E;">
                            <div style="display: inline-block; padding: 3px 10px; background: rgba(34, 197, 94, 0.2); border: 1px solid rgba(34, 197, 94, 0.5); border-radius: 12px; font-size: 11px; font-weight: 700; color: #4ade80; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">
                                CMS Secretariat Alert
                            </div>
                            <h1 style="margin: 0; font-size: 22px; font-weight: 800; color: #ffffff;">
                                New {{ ucfirst($registration->type ?? 'Delegate') }} Submission
                            </h1>
                            <p style="margin: 4px 0 0 0; font-size: 12px; color: #94a3b8;">
                                MARPORTS GLOBAL 2027 • Ref #{{ $refNumber }}
                            </p>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding: 30px 30px 25px 30px;">
                            <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.5; color: #334155;">
                                A new submission has just been recorded on the MARPORTS GLOBAL 2027 website portal:
                            </p>

                            <!-- Key Metrics -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden; margin-bottom: 25px; font-size: 13px;">
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; width: 35%; border-bottom: 1px solid #E2E8F0;">Reference Number</td>
                                    <td style="padding: 10px 14px; color: #0A1E3F; font-weight: 800; border-bottom: 1px solid #E2E8F0;">Ref #{{ $refNumber }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Applicant Name</td>
                                    <td style="padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #E2E8F0;">{{ $registration->full_name }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Organization</td>
                                    <td style="padding: 10px 14px; color: #0f172a; font-weight: 600; border-bottom: 1px solid #E2E8F0;">{{ $registration->organization }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Job Title</td>
                                    <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #E2E8F0;">{{ $registration->designation ?? '—' }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Pass Tier / Type</td>
                                    <td style="padding: 10px 14px; color: #0E4B75; font-weight: 700; border-bottom: 1px solid #E2E8F0;">{{ $registration->pass_tier }} ({{ ucfirst($registration->type) }})</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Work Email</td>
                                    <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #E2E8F0;">
                                        <a href="mailto:{{ $registration->email }}" style="color: #0E4B75;">{{ $registration->email }}</a>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Phone</td>
                                    <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #E2E8F0;">
                                        @if(!empty($registration->phone))
                                            <a href="tel:{{ $registration->phone }}" style="color: #0E4B75;">{{ $registration->phone }}</a>
                                        @else
                                            —
                                        @endif
                                    </td>
                                </tr>
                                @if(!empty($registration->message))
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F8FAFC; color: #64748b; font-weight: 600;">Message / Notes</td>
                                    <td style="padding: 10px 14px; color: #334155; line-height: 1.5;">{{ $registration->message }}</td>
                                </tr>
                                @endif
                            </table>

                            <!-- CTA Button -->
                            <div style="text-align: center; margin: 30px 0 15px 0;">
                                <a href="{{ $cmsUrl }}" style="display: inline-block; padding: 13px 28px; background-color: #0A1E3F; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 13px; letter-spacing: 0.5px; text-transform: uppercase;">
                                    View in CMS Registrations Dashboard →
                                </a>
                            </div>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #F8FAFC; padding: 18px; text-align: center; color: #94a3b8; font-size: 11px; border-top: 1px solid #E2E8F0;">
                            Automated Secretariat Notification • MARPORTS GLOBAL 2027 Content Management System
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
