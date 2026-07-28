using System.Security.Cryptography;
using System.Text;
using FluentValidation;
using ITInstituteManagementSystem.Application.Common.Interfaces;
using ITInstituteManagementSystem.Domain.Entities;
using MediatR;
using Microsoft.Extensions.Logging;

namespace ITInstituteManagementSystem.Application.Features.Authentication.Commands;

public class RegisterCommandHandler : IRequestHandler<RegisterCommand, RegisterResponse>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly IEmailService _emailService;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ILogger<RegisterCommandHandler> _logger;

    public RegisterCommandHandler(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        IEmailService emailService,
        IUnitOfWork unitOfWork,
        ILogger<RegisterCommandHandler> logger)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _emailService = emailService;
        _unitOfWork = unitOfWork;
        _logger = logger;
    }

    public async Task<RegisterResponse> Handle(RegisterCommand request, CancellationToken cancellationToken)
    {
        try
        {
            // Check if email already exists
            var existingUser = await _userRepository.GetByEmailAsync(request.Email, cancellationToken);
            if (existingUser != null)
            {
                throw new ValidationException("Email is already registered. Please use a different email or login.");
            }

            // Generate verification token
            var verificationToken = GenerateSecureToken();

            // Create user entity
            var user = new User
            {
                FirstName = request.FirstName.Trim(),
                LastName = request.LastName.Trim(),
                Email = request.Email, // Already normalized in controller
                PasswordHash = _passwordHasher.HashPassword(request.Password),
                Role = request.Role,
                AcceptTerms = request.AcceptTerms,
                IsEmailVerified = false,
                EmailVerificationToken = verificationToken,
                EmailVerificationTokenExpiry = DateTime.UtcNow.AddHours(24),
                CreatedAt = DateTime.UtcNow
            };

            await _userRepository.AddAsync(user, cancellationToken);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            // Send verification email as background job
            await SendVerificationEmailAsync(user, verificationToken);

            _logger.LogInformation($"User registered successfully: {user.Email} with ID: {user.Id}");

            return new RegisterResponse
            {
                UserId = user.Id,
                Email = user.Email,
                IsEmailVerified = false,
                Message = "User registered successfully. Please check your email for activation link."
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Registration failed for email: {request.Email}");
            throw;
        }
    }

    private string GenerateSecureToken()
    {
        var randomBytes = new byte[32];
        using (var rng = RandomNumberGenerator.Create())
        {
            rng.GetBytes(randomBytes);
        }
        return Convert.ToBase64String(randomBytes)
            .Replace('+', '-')
            .Replace('/', '_')
            .TrimEnd('=');
    }

    private async Task SendVerificationEmailAsync(User user, string token)
    {
        try
        {
            var verificationLink = $"https://app.institute.com/verify-email?token={Uri.EscapeDataString(token)}";

            var emailBody = $@"
                <html>
                <body style='font-family: Arial, sans-serif;'>
                    <h2>Welcome to IT Institute!</h2>
                    <p>Hi {user.FirstName} {user.LastName},</p>
                    <p>Thank you for registering with IT Institute Management System.</p>
                    <p>Please verify your email address by clicking the link below:</p>
                    <p>
                        <a href='{verificationLink}' 
                           style='background-color: #4CAF50; color: white; padding: 12px 24px; 
                                  text-decoration: none; border-radius: 4px; display: inline-block;'>
                            Verify Email Address
                        </a>
                    </p>
                    <p>Or copy and paste this link in your browser:</p>
                    <p>{verificationLink}</p>
                    <p>This link will expire in 24 hours.</p>
                    <p>If you did not register for an account, please ignore this email.</p>
                    <br>
                    <p>Best regards,<br>IT Institute Team</p>
                </body>
                </html>
            ";

            await _emailService.SendEmailAsync(
                user.Email,
                "Welcome to IT Institute - Verify Your Email",
                emailBody
            );

            _logger.LogInformation($"Verification email sent to: {user.Email}");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Failed to send verification email to: {user.Email}");
            // Don't throw - email failure shouldn't stop registration
        }
    }
}