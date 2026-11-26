<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CMS Staff Account – MARPORTS GLOBAL 2027</title>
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
                                Administrative Access
                            </div>
                            <h1 style="margin: 0; font-size: 22px; font-weight: 800; color: #ffffff;">
                                Welcome to MARPORTS GLOBAL CMS
                            </h1>
                            <p style="margin: 4px 0 0 0; font-size: 12px; color: #94a3b8;">
                                Staff Account Provisioned
                            </p>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding: 30px 30px 25px 30px;">
                            <h2 style="margin: 0 0 14px 0; font-size: 18px; font-weight: 700; color: #0A1E3F;">
                                Hello {{ $user->name }},
                            </h2>
                            <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #334155;">
                                An administrative staff account has been created for you on the <strong>MARPORTS GLOBAL 2027</strong> Content Management System. You can now log in to manage registrations, speakers, partners, and site settings.
                            </p>

                            <!-- Credentials Box -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden; margin-bottom: 25px; font-size: 13px;">
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F1F5F9; color: #64748b; font-weight: 600; width: 35%; border-bottom: 1px solid #E2E8F0;">Portal URL</td>
                                    <td style="padding: 10px 14px; color: #0E4B75; font-weight: 600; border-bottom: 1px solid #E2E8F0;">
                                        <a href="{{ $loginUrl }}" style="color: #0E4B75;">{{ $loginUrl }}</a>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F1F5F9; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Login Email</td>
                                    <td style="padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #E2E8F0;">{{ $user->email }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F1F5F9; color: #64748b; font-weight: 600; border-bottom: 1px solid #E2E8F0;">Assigned Role</td>
                                    <td style="padding: 10px 14px; color: #0A1E3F; font-weight: 700; border-bottom: 1px solid #E2E8F0;">{{ $user->role }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 14px; background-color: #F1F5F9; color: #64748b; font-weight: 600;">Temporary Password</td>
                                    <td style="padding: 10px 14px; color: #0f172a; font-family: monospace; font-size: 14px; font-weight: 700; background-color: #FFFBEB;">{{ $plainPassword }}</td>
                                </tr>
                            </table>

                            <!-- CTA Button -->
                            <div style="text-align: center; margin: 25px 0 20px 0;">
                                <a href="{{ $loginUrl }}" style="display: inline-block; padding: 13px 28px; background-color: #22C55E; color: #0A1E3F; text-decoration: none; border-radius: 8px; font-weight: 800; font-size: 13px; letter-spacing: 0.5px; text-transform: uppercase;">
                                    Sign In to CMS Portal →
                                </a>
                            </div>

                            <p style="margin: 0; font-size: 12px; color: #64748b; line-height: 1.5;">
                                <em>Security Notice:</em> For your account's protection, please navigate to <strong>Settings & Profile</strong> upon your first sign-in and update your password.
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #F8FAFC; padding: 18px; text-align: center; color: #94a3b8; font-size: 11px; border-top: 1px solid #E2E8F0;">
                            MARPORTS GLOBAL 2027 • Content Management & Administration System
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
