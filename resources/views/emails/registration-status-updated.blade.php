<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Status – MARPORTS GLOBAL 2027</title>
</head>
<body style="margin: 0; padding: 0; background-color: #070e1b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #334155;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #070e1b; padding: 30px 10px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" max-width="620" cellspacing="0" cellpadding="0" border="0" style="max-width: 620px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
                    <!-- Header -->
                    <tr>
                        <td style="background-color: #0A1E3F; padding: 35px 30px; text-align: center; border-bottom: 3px solid {{ $status === 'approved' ? '#22C55E' : '#E04E78' }};">
                            <div style="display: inline-block; padding: 4px 14px; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 20px; font-size: 11px; font-weight: 700; color: {{ $status === 'approved' ? '#4ade80' : '#f87171' }}; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 12px;">
                                Status: {{ strtoupper($status) }}
                            </div>
                            <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #ffffff;">
                                MARPORTS <span style="color: #E04E78;">GLOBAL</span> 2027
                            </h1>
                            <p style="margin: 6px 0 0 0; font-size: 13px; color: #F0D9A0; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;">
                                Conference & Excellence Awards
                            </p>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding: 35px 35px 25px 35px;">
                            <h2 style="margin: 0 0 14px 0; font-size: 18px; font-weight: 700; color: #0A1E3F;">
                                Dear {{ $registration->full_name }},
                            </h2>

                            @if($status === 'approved')
                                <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #334155;">
                                    We are pleased to inform you that your registration for <strong>MARPORTS GLOBAL 2027</strong> has been <strong style="color: #16a34a;">officially approved</strong>. Your delegate access has been provisioned.
                                </p>

                                <!-- Pass Voucher Card -->
                                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background: linear-gradient(135deg, #0A1E3F 0%, #0E4B75 100%); border-radius: 12px; margin-bottom: 25px; color: #ffffff;">
                                    <tr>
                                        <td style="padding: 24px;">
                                            <div style="font-size: 11px; font-weight: 700; color: #F0D9A0; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 6px;">
                                                Official Delegate Pass Voucher
                                            </div>
                                            <div style="font-size: 22px; font-weight: 800; color: #ffffff; margin-bottom: 2px;">
                                                {{ $registration->full_name }}
                                            </div>
                                            <div style="font-size: 13px; color: #cbd5e1; margin-bottom: 15px;">
                                                {{ $registration->designation ? $registration->designation . ' • ' : '' }}{{ $registration->organization }}
                                            </div>
                                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top: 1px solid rgba(255,255,255,0.15); padding-top: 12px; font-size: 12px;">
                                                <tr>
                                                    <td style="color: #F0D9A0; font-weight: 600;">Pass Category:</td>
                                                    <td align="right" style="color: #ffffff; font-weight: 700;">{{ $registration->pass_tier }}</td>
                                                </tr>
                                                <tr>
                                                    <td style="color: #F0D9A0; font-weight: 600; padding-top: 6px;">Reference Number:</td>
                                                    <td align="right" style="color: #ffffff; font-weight: 700; padding-top: 6px;">Ref #{{ $refNumber }}</td>
                                                </tr>
                                                <tr>
                                                    <td style="color: #F0D9A0; font-weight: 600; padding-top: 6px;">Date & Venue:</td>
                                                    <td align="right" style="color: #ffffff; padding-top: 6px;">5 Feb 2027 • Taj Coromandel, Chennai</td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                </table>

                                <h3 style="margin: 0 0 10px 0; font-size: 14px; font-weight: 700; color: #0A1E3F;">
                                    Check-in & Badge Collection Guidelines
                                </h3>
                                <ul style="margin: 0 0 25px 0; padding-left: 20px; font-size: 13px; line-height: 1.6; color: #475569;">
                                    <li>Please present this email or quote your <strong>Ref #{{ $refNumber }}</strong> at the Delegate Registration Desk upon arrival.</li>
                                    <li>Registration desk opens at <strong>08:30 AM IST</strong> on 5th February 2027 at Taj Coromandel, Chennai.</li>
                                    <li>Dress Code: Business Formal / National Dress.</li>
                                </ul>
                            @else
                                <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #334155;">
                                    Thank you for your interest in attending <strong>MARPORTS GLOBAL 2027</strong>.
                                </p>
                                <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #475569;">
                                    We regret to inform you that due to capacity limits at Taj Coromandel for the selected pass tier, we are unable to confirm your pass reservation at this time. Your profile has been placed on our standby waitlist.
                                </p>
                                <p style="margin: 0 0 25px 0; font-size: 14px; line-height: 1.6; color: #475569;">
                                    Should additional seating or sponsor guest allocations become available, our secretariat will reach out to you directly.
                                </p>
                            @endif

                            <!-- Contact Box -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F8FAFC; border-radius: 8px; padding: 14px 18px; font-size: 12px; color: #64748b; border: 1px solid #E2E8F0;">
                                <tr>
                                    <td>
                                        <strong>Secretariat Assistance:</strong><br>
                                        Email: <a href="mailto:jayadev@marportsglobal.com" style="color: #0E4B75;">jayadev@marportsglobal.com</a> | Phone: +91 9633958465<br>
                                        E HUB EVENTS PRIVATE LIMITED (<a href="https://www.ehub.events" target="_blank" style="color: #0E4B75;">www.ehub.events</a>)
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #070e1b; padding: 20px; text-align: center; color: #94a3b8; font-size: 11px;">
                            © 2027 MARPORTS GLOBAL. All rights reserved.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
