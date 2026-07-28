using System.Net;
using System.Net.Mail;
using ITInstituteManagementSystem.Application.Common.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace ITInstituteManagementSystem.Infrastructure.Email;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;
    private readonly ILogger<EmailService> _logger;

    public EmailService(IConfiguration configuration, ILogger<EmailService> logger)
    {
        _configuration = configuration;
        _logger = logger;
    }

    public async Task SendEmailAsync(string to, string subject, string body)
    {
        try
        {
            var smtpServer = _configuration["EmailSettings:SmtpServer"] ?? "smtp.gmail.com";
            var smtpPort = int.Parse(_configuration["EmailSettings:SmtpPort"] ?? "587");
            var senderEmail = _configuration["EmailSettings:SenderEmail"] ?? "noreply@itinstitute.com";
            var senderName = _configuration["EmailSettings:SenderName"] ?? "IT Institute";
            var password = _configuration["EmailSettings:Password"];

            // Validate configuration
            if (string.IsNullOrEmpty(password))
            {
                _logger.LogError("Email password is not configured. Please set EmailSettings:Password in appsettings.json");
                throw new InvalidOperationException("Email password is not configured");
            }

            using var client = new SmtpClient(smtpServer, smtpPort)
            {
                EnableSsl = true,
                Credentials = new NetworkCredential(senderEmail, password),
                DeliveryMethod = SmtpDeliveryMethod.Network,
                UseDefaultCredentials = false,
                Timeout = 30000 // 30 seconds timeout
            };

            using var message = new MailMessage
            {
                From = new MailAddress(senderEmail, senderName),
                Subject = subject,
                Body = body,
                IsBodyHtml = true,
                Priority = MailPriority.Normal
            };
            message.To.Add(to);

            await client.SendMailAsync(message);
            _logger.LogInformation($"Email sent successfully to: {to}");
        }
        catch (SmtpException smtpEx)
        {
            _logger.LogError(smtpEx, $"SMTP error while sending email to {to}: {smtpEx.Message}");
            throw; // Re-throw for upper layers to handle
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Failed to send email to {to}: {ex.Message}");
            throw; // Re-throw for upper layers to handle
        }
    }

    public async Task<bool> SendEmailAsyncWithResult(string to, string subject, string body)
    {
        try
        {
            await SendEmailAsync(to, subject, body);
            return true;
        }
        catch
        {
            return false;
        }
    }
}