using System.Security.Cryptography;
using System.Text;
using FluentValidation;
using ITInstituteManagementSystem.Application.Common.Interfaces;
using ITInstituteManagementSystem.Domain.Entities;
using MediatR;
using Microsoft.Extensions.Logging;

namespace ITInstituteManagementSystem.Application.Features.Authentication.Commands;

public class LoginCommandHandler : IRequestHandler<LoginCommand, LoginResponse>
{
    private readonly IUserRepository _userRepository;
    private readonly IRefreshTokenRepository _refreshTokenRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly IJwtTokenGenerator _jwtTokenGenerator;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ILogger<LoginCommandHandler> _logger;

    public LoginCommandHandler(
        IUserRepository userRepository,
        IRefreshTokenRepository refreshTokenRepository,
        IPasswordHasher passwordHasher,
        IJwtTokenGenerator jwtTokenGenerator,
        IUnitOfWork unitOfWork,
        ILogger<LoginCommandHandler> logger)
    {
        _userRepository = userRepository;
        _refreshTokenRepository = refreshTokenRepository;
        _passwordHasher = passwordHasher;
        _jwtTokenGenerator = jwtTokenGenerator;
        _unitOfWork = unitOfWork;
        _logger = logger;
    }

    public async Task<LoginResponse> Handle(LoginCommand request, CancellationToken cancellationToken)
    {
        try
        {
            _logger.LogInformation($"Login attempt for email: {request.Email}");

            // Get user by email (already normalized in controller)
            var user = await _userRepository.GetByEmailAsync(request.Email, cancellationToken);
            if (user == null)
            {
                _logger.LogWarning($"Login failed - User not found: {request.Email}");
                throw new ValidationException("Invalid email or password");
            }

            // Check if email is verified (skip in development for testing)
            var skipEmailVerification = true; // Set to false in production
            if (!skipEmailVerification && !user.IsEmailVerified)
            {
                _logger.LogWarning($"Login failed - Email not verified: {request.Email}");
                throw new ValidationException("Please verify your email before logging in");
            }

            if (user.LockoutEnd.HasValue && user.LockoutEnd.Value > DateTime.UtcNow)
            {
                var remainingMinutes = (user.LockoutEnd.Value - DateTime.UtcNow).Minutes;
                _logger.LogWarning($"Login failed - Account locked for user: {request.Email}");
                throw new ValidationException($"Account is locked. Please try again in {remainingMinutes} minutes");
            }

            // Verify password
            var isPasswordValid = _passwordHasher.VerifyPassword(request.Password, user.PasswordHash);
            if (!isPasswordValid)
            {
                user.FailedLoginAttempts++;
                await _userRepository.UpdateAsync(user, cancellationToken);

                // Lock account after 5 failed attempts
                if (user.FailedLoginAttempts >= 5)
                {
                    user.LockoutEnd = DateTime.UtcNow.AddMinutes(15);
                    await _userRepository.UpdateAsync(user, cancellationToken);
                    await _unitOfWork.SaveChangesAsync(cancellationToken);

                    _logger.LogWarning($"Account locked for 15 minutes: {request.Email}");
                    throw new ValidationException("Too many failed attempts. Account locked for 15 minutes");
                }

                await _unitOfWork.SaveChangesAsync(cancellationToken);
                _logger.LogWarning($"Login failed - Invalid password for: {request.Email}");
                throw new ValidationException("Invalid email or password");
            }

            // Reset failed attempts on successful login
            user.FailedLoginAttempts = 0;
            user.LockoutEnd = null;
            user.LastLoginAt = DateTime.UtcNow;
            await _userRepository.UpdateAsync(user, cancellationToken);

            // Generate JWT token
            var permissions = GetUserPermissions(user.Role);
            var accessToken = _jwtTokenGenerator.GenerateAccessToken(user, permissions);
            var refreshToken = _jwtTokenGenerator.GenerateRefreshToken();

            // Hash refresh token for storage
            var refreshTokenHash = HashRefreshToken(refreshToken);

            // Store refresh token
            var refreshTokenEntity = new RefreshToken
            {
                UserId = user.Id,
                TokenHash = refreshTokenHash,
                ExpiryDate = request.RememberMe
                    ? DateTime.UtcNow.AddDays(7)
                    : DateTime.UtcNow.AddHours(24),
                IsRevoked = false,
                DeviceInfo = request.DeviceInfo,
                IpAddress = request.IpAddress,
                CreatedAt = DateTime.UtcNow
            };

            await _refreshTokenRepository.AddAsync(refreshTokenEntity, cancellationToken);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            _logger.LogInformation($"Login successful for user: {user.Email}");

            return new LoginResponse
            {
                AccessToken = accessToken,
                RefreshToken = refreshToken,
                ExpiresIn = 3600, // 60 minutes in seconds
                User = new UserInfoDto
                {
                    UserId = user.Id,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    Email = user.Email,
                    Role = user.Role,
                    IsEmailVerified = user.IsEmailVerified,
                    Permissions = permissions
                }
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Login failed for email: {request.Email}");
            throw;
        }
    }

    private List<string> GetUserPermissions(string role)
    {
        // This can be expanded based on your permission system
        return role switch
        {
            "Admin" => new List<string>
            {
                "users:read", "users:write", "users:delete",
                "students:read", "students:write", "students:delete",
                "courses:read", "courses:write", "courses:delete",
                "batches:read", "batches:write", "batches:delete",
                "attendance:read", "attendance:write",
                "fees:read", "fees:write",
                "reports:read", "reports:write",
                "settings:read", "settings:write"
            },
            "Teacher" => new List<string>
            {
                "students:read",
                "courses:read",
                "batches:read",
                "attendance:read", "attendance:write",
                "grades:read", "grades:write"
            },
            "Staff" => new List<string>
            {
                "students:read", "students:write",
                "courses:read",
                "batches:read", "batches:write",
                "attendance:read",
                "fees:read", "fees:write"
            },
            "Student" => new List<string>
            {
                "profile:read", "profile:write",
                "courses:read",
                "attendance:read",
                "grades:read",
                "fees:read"
            },
            _ => new List<string>()
        };
    }

    private string HashRefreshToken(string refreshToken)
    {
        using var sha256 = SHA256.Create();
        var bytes = Encoding.UTF8.GetBytes(refreshToken);
        var hash = sha256.ComputeHash(bytes);
        return Convert.ToBase64String(hash);
    }
}