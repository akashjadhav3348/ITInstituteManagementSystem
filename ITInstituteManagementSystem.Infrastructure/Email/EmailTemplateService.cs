using ITInstituteManagementSystem.Application.Common.Interfaces;
using ITInstituteManagementSystem.Domain.Entities;
using Microsoft.Extensions.Configuration;

namespace ITInstituteManagementSystem.Infrastructure.Email;

public class EmailTemplateService
{
    private readonly IConfiguration _configuration;

    public EmailTemplateService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    // ─── Shared layout shell ───────────────────────────────────────────────────
    private static string Wrap(string content, string preheader = "")
    {
        var year = DateTime.UtcNow.Year;
        return $@"<!DOCTYPE html>
<html lang='en'>
<head>
  <meta charset='UTF-8'>
  <meta name='viewport' content='width=device-width, initial-scale=1.0'>
  <meta name='x-apple-disable-message-reformatting'>
  <title>IT Institute</title>
  <!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
  <style>
    /* Reset */
    body, table, td, a {{ -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }}
    table, td {{ mso-table-lspace:0; mso-table-rspace:0; }}
    img {{ -ms-interpolation-mode:bicubic; border:0; display:block; }}

    /* Tokens */
    :root {{
      --navy:   #0f172a;
      --blue:   #0ea5e9;
      --blue-d: #0284c7;
      --slate:  #334155;
      --muted:  #64748b;
      --border: #e2e8f0;
      --bg:     #f8fafc;
      --white:  #ffffff;
      --amber:  #f59e0b;
      --red:    #ef4444;
      --green:  #22c55e;
    }}

    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      padding: 0;
      background-color: #f1f5f9;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
                   'Helvetica Neue', Arial, sans-serif;
      font-size: 15px;
      line-height: 1.7;
      color: #0f172a;
    }}

    /* Shell */
    .shell {{
      max-width: 600px;
      margin: 32px auto;
      background: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
    }}

    /* Accent bar */
    .accent-bar {{
      height: 4px;
      background: linear-gradient(90deg, #0ea5e9 0%, #38bdf8 100%);
    }}

    /* Header */
    .header {{
      background-color: #0f172a;
      padding: 36px 40px 32px;
      text-align: center;
    }}
    .header .wordmark {{
      display: inline-block;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #94a3b8;
    }}
    .header .wordmark span {{
      color: #0ea5e9;
    }}
    .header h1 {{
      margin: 14px 0 6px;
      font-size: 26px;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: -0.3px;
    }}
    .header .subtitle {{
      margin: 0;
      font-size: 14px;
      color: #94a3b8;
    }}

    /* Body */
    .body {{
      padding: 36px 40px 28px;
    }}
    .salutation {{
      font-size: 16px;
      color: #0f172a;
      margin: 0 0 10px;
    }}
    .salutation strong {{ color: #0ea5e9; }}
    .lead {{
      color: #334155;
      margin: 0 0 28px;
    }}

    /* Section card */
    .card {{
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 20px 24px;
      margin: 0 0 20px;
    }}
    .card-label {{
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #64748b;
      margin: 0 0 14px;
    }}
    .row {{
      display: flex;
      align-items: baseline;
      padding: 8px 0;
      border-bottom: 1px solid #e2e8f0;
      font-size: 14px;
    }}
    .row:last-child {{ border-bottom: none; }}
    .row-key {{
      width: 130px;
      flex-shrink: 0;
      color: #64748b;
      font-weight: 500;
    }}
    .row-val {{
      color: #0f172a;
      word-break: break-word;
    }}

    /* Credentials card */
    .creds {{
      background: #fffbeb;
      border: 1px solid #fde68a;
      border-radius: 8px;
      padding: 20px 24px;
      margin: 0 0 20px;
    }}
    .creds .card-label {{ color: #92400e; }}
    .creds .row {{ border-bottom-color: #fde68a; }}
    .creds .row-key {{ color: #92400e; }}
    .creds .row-val {{
      font-family: 'SF Mono', 'Fira Code', 'Cascadia Code', Consolas,
                   'Courier New', monospace;
      font-size: 13px;
      font-weight: 600;
      background: #ffffff;
      border: 1px solid #fde68a;
      padding: 2px 8px;
      border-radius: 4px;
      color: #78350f;
    }}
    .creds-notice {{
      margin-top: 12px;
      font-size: 13px;
      color: #92400e;
    }}

    /* Status badge */
    .badge {{
      display: inline-block;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      padding: 2px 8px;
      border-radius: 20px;
      margin-left: 8px;
      vertical-align: middle;
    }}
    .badge-green  {{ background: #dcfce7; color: #166534; }}
    .badge-blue   {{ background: #dbeafe; color: #1e40af; }}
    .badge-red    {{ background: #fee2e2; color: #991b1b; }}

    /* CTA */
    .cta-wrap {{
      text-align: center;
      margin: 28px 0 20px;
    }}
    .cta {{
      display: inline-block;
      background-color: #0ea5e9;
      color: #ffffff !important;
      text-decoration: none;
      font-size: 15px;
      font-weight: 600;
      padding: 13px 40px;
      border-radius: 6px;
      letter-spacing: 0.01em;
    }}
    .cta-url {{
      display: block;
      text-align: center;
      font-size: 12px;
      color: #64748b;
      margin-top: 8px;
      word-break: break-all;
    }}

    /* Info notice */
    .notice {{
      border-left: 3px solid #0ea5e9;
      background: #f0f9ff;
      border-radius: 0 6px 6px 0;
      padding: 12px 16px;
      margin: 0 0 20px;
      font-size: 13px;
      color: #0c4a6e;
    }}
    .notice.warn {{
      border-left-color: #f59e0b;
      background: #fffbeb;
      color: #78350f;
    }}
    .notice ul {{
      margin: 6px 0 0;
      padding-left: 18px;
    }}
    .notice ul li {{ margin: 3px 0; }}

    /* Divider */
    .divider {{
      border: none;
      border-top: 1px solid #e2e8f0;
      margin: 24px 0;
    }}

    /* Support line */
    .support {{
      text-align: center;
      font-size: 13px;
      color: #64748b;
    }}
    .support a {{
      color: #0ea5e9;
      text-decoration: none;
      font-weight: 500;
    }}

    /* Footer */
    .footer {{
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
      padding: 24px 40px;
      text-align: center;
      font-size: 12px;
      color: #94a3b8;
    }}
    .footer a {{
      color: #64748b;
      text-decoration: none;
    }}
    .footer a:hover {{ text-decoration: underline; }}
    .footer .links {{ margin: 8px 0; }}
    .footer .links a {{ margin: 0 10px; }}

    /* Mobile */
    @media only screen and (max-width: 480px) {{
      .shell {{ margin: 0; border-radius: 0; border: none; }}
      .header {{ padding: 28px 24px 24px; }}
      .body {{ padding: 24px 20px 20px; }}
      .footer {{ padding: 20px 24px; }}
      .row {{ flex-direction: column; }}
      .row-key {{ width: 100%; margin-bottom: 2px; }}
      .cta {{ width: 100%; text-align: center; padding: 13px 20px; }}
    }}
  </style>
</head>
<body>
  {(string.IsNullOrEmpty(preheader) ? "" : $"<div style='display:none;max-height:0;overflow:hidden;'>{preheader}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>")}
  <div class='shell'>
    <div class='accent-bar'></div>
    {content}
    <div class='footer'>
      <div style='font-weight:600; color:#475569; font-size:13px; margin-bottom:4px;'>
        IT Institute Management System
      </div>
      <div style='margin-bottom:8px;'>Empowering education through technology</div>
      <div class='links'>
        <a href='#'>Privacy policy</a>
        <a href='#'>Terms of service</a>
        <a href='#'>Help center</a>
      </div>
      <div style='margin-top:10px;'>
        &copy; {year} IT Institute. All rights reserved.<br>
        This is an automated message — please do not reply.
      </div>
    </div>
  </div>
</body>
</html>";
    }

    // ─── Registration confirmation ─────────────────────────────────────────────
    public string GetRegistrationConfirmationHtml(User user, string password)
    {
        var frontendUrl = _configuration["AppSettings:FrontendUrl"] ?? "http://localhost:4200";
        var roleIsAdmin = string.Equals(user.Role, "admin", StringComparison.OrdinalIgnoreCase);
        var roleBadge = roleIsAdmin
            ? "<span class='badge badge-red'>Administrator</span>"
            : $"<span class='badge badge-blue'>{user.Role}</span>";

        var body = $@"
<div class='header'>
  <div class='wordmark'>IT <span>Institute</span></div>
  <h1>Welcome aboard</h1>
  <p class='subtitle'>Your account is ready</p>
</div>

<div class='body'>
  <p class='salutation'>Hi <strong>{user.FirstName}</strong>,</p>
  <p class='lead'>
    Your IT Institute account has been created. Below are your account details
    and login credentials — keep this email somewhere safe.
  </p>

  <div class='card'>
    <div class='card-label'>Account details</div>
    <div class='row'>
      <span class='row-key'>Full name</span>
      <span class='row-val'><strong>{user.FirstName} {user.LastName}</strong></span>
    </div>
    <div class='row'>
      <span class='row-key'>Email</span>
      <span class='row-val'>{user.Email}</span>
    </div>
    <div class='row'>
      <span class='row-key'>Role</span>
      <span class='row-val'>{user.Role} {roleBadge}</span>
    </div>
    <div class='row'>
      <span class='row-key'>Status</span>
      <span class='row-val'>Active <span class='badge badge-green'>Verified</span></span>
    </div>
    <div class='row'>
      <span class='row-key'>Registered</span>
      <span class='row-val'>{DateTime.UtcNow:MMMM dd, yyyy} at {DateTime.UtcNow:HH:mm} UTC</span>
    </div>
  </div>

  <div class='creds'>
    <div class='card-label'>Login credentials</div>
    <div class='row'>
      <span class='row-key'>Email</span>
      <span class='row-val'>{user.Email}</span>
    </div>
    <div class='row'>
      <span class='row-key'>Password</span>
      <span class='row-val'>{password}</span>
    </div>
    <p class='creds-notice'>
      Change this password on your first login. Never share it with anyone.
    </p>
  </div>

  <div class='cta-wrap'>
    <a href='{frontendUrl}/login' class='cta'>Log in to your account</a>
    <span class='cta-url'>{frontendUrl}/login</span>
  </div>

  <div class='notice'>
    <strong>Getting started</strong>
    <ul>
      <li>Bookmark the login page for easy access</li>
      <li>Update your password immediately after first login</li>
      <li>Keep your profile information up to date</li>
      <li>Contact support if you need any help</li>
    </ul>
  </div>

  <div class='notice warn'>
    This email contains your login credentials. If you did not request this
    account, contact <a href='mailto:support@itinstitute.com'>support@itinstitute.com</a>
    immediately.
  </div>

  <hr class='divider'>

  <p class='support'>
    Questions? Reach us at
    <a href='mailto:support@itinstitute.com'>support@itinstitute.com</a>
  </p>
</div>";

        return Wrap(body, $"Your IT Institute account is ready, {user.FirstName}");
    }

    // ─── Welcome ───────────────────────────────────────────────────────────────
    public string GetWelcomeHtml(User user)
    {
        var frontendUrl = _configuration["AppSettings:FrontendUrl"] ?? "http://localhost:4200";

        var body = $@"
<div class='header'>
  <div class='wordmark'>IT <span>Institute</span></div>
  <h1>Welcome, {user.FirstName}</h1>
  <p class='subtitle'>You're all set</p>
</div>

<div class='body'>
  <p class='salutation'>Hi <strong>{user.FirstName}</strong>,</p>
  <p class='lead'>
    Your IT Institute account is active and ready to use. Log in to get started.
  </p>

  <div class='cta-wrap'>
    <a href='{frontendUrl}/login' class='cta'>Log in now</a>
  </div>

  <div class='notice'>
    If you have any questions or run into any issues, the support team is here to help.
  </div>

  <hr class='divider'>
  <p class='support'>
    <a href='mailto:support@itinstitute.com'>support@itinstitute.com</a>
  </p>
</div>";

        return Wrap(body, $"Welcome to IT Institute, {user.FirstName}");
    }

    // ─── Password reset ────────────────────────────────────────────────────────
    public string GetPasswordResetHtml(User user, string resetToken)
    {
        var frontendUrl = _configuration["AppSettings:FrontendUrl"] ?? "http://localhost:4200";
        var resetLink = $"{frontendUrl}/reset-password?token={Uri.EscapeDataString(resetToken)}";

        var body = $@"
<div class='header'>
  <div class='wordmark'>IT <span>Institute</span></div>
  <h1>Password reset</h1>
  <p class='subtitle'>A reset was requested for your account</p>
</div>

<div class='body'>
  <p class='salutation'>Hi <strong>{user.FirstName}</strong>,</p>
  <p class='lead'>
    We received a request to reset the password for your IT Institute account.
    Use the button below to choose a new password.
  </p>

  <div class='cta-wrap'>
    <a href='{resetLink}' class='cta'>Reset your password</a>
    <span class='cta-url'>{resetLink}</span>
  </div>

  <div class='notice warn'>
    This link expires in <strong>1 hour</strong>. If you did not request a
    password reset, you can safely ignore this email — your password will not change.
    Never share this link with anyone.
  </div>

  <hr class='divider'>
  <p class='support'>
    Need help? Contact us at
    <a href='mailto:support@itinstitute.com'>support@itinstitute.com</a>
  </p>
</div>";

        return Wrap(body, $"Reset your IT Institute password, {user.FirstName}");
    }
}