using FluentValidation;
using ITInstituteManagementSystem.Application.Common.Interfaces;
using ITInstituteManagementSystem.Application.Features.Authentication.Commands;
using ITInstituteManagementSystem.Domain.Entities;
using ITInstituteManagementSystem.Infrastructure.Email;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;

namespace ITInstituteManagementSystem.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IMediator _mediator;
    private readonly ILogger<AuthController> _logger;
    private readonly IUserRepository _userRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IEmailService _emailService;
    private readonly EmailTemplateService _emailTemplateService;
    private readonly IWebHostEnvironment _environment;
    private readonly IConfiguration _configuration;

    public AuthController(
        IMediator mediator,
        ILogger<AuthController> logger,
        IUserRepository userRepository,
        IUnitOfWork unitOfWork,
        IEmailService emailService,
        EmailTemplateService emailTemplateService,
        IWebHostEnvironment environment,
        IConfiguration configuration)
    {
        _mediator = mediator;
        _logger = logger;
        _userRepository = userRepository;
        _unitOfWork = unitOfWork;
        _emailService = emailService;
        _emailTemplateService = emailTemplateService;
        _environment = environment;
        _configuration = configuration;
    }

    [HttpPost("register")]
    [ProducesResponseType(typeof(object), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(object), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(object), StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Register([FromBody] RegisterCommand command)
    {
        try
        {
            _logger.LogInformation($"Registration attempt for: {command.Email}");

            // Normalize email for case-insensitive comparison
            command.Email = command.Email?.Trim().ToLowerInvariant() ?? string.Empty;

            var result = await _mediator.Send(command);

            // Send registration confirmation email with all details (NO VERIFICATION REQUIRED)
            _ = Task.Run(async () =>
            {
                try
                {
                    var user = await _userRepository.GetByEmailAsync(command.Email);
                    if (user != null)
                    {
                        // Generate beautiful HTML email with user details and password
                        var emailBody = _emailTemplateService.GetRegistrationConfirmationHtml(user, command.Password);
                        await _emailService.SendEmailAsync(
                            user.Email,
                            "🎓 Welcome to IT Institute - Registration Confirmation",
                            emailBody
                        );
                        _logger.LogInformation($"Registration confirmation email sent to: {user.Email}");
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, $"Failed to send confirmation email to: {command.Email}");
                }
            });

            return StatusCode(StatusCodes.Status201Created, new
            {
                statusCode = 201,
                message = "Registration successful! Your account is ready to use.",
                data = new
                {
                    userId = result.UserId,
                    email = result.Email,
                    firstName = result.FirstName,
                    lastName = result.LastName,
                    role = result.Role,
                    isEmailVerified = true, // Auto-verified
                    requiresEmailVerification = false // No verification needed
                }
            });
        }
        catch (ValidationException ex)
        {
            _logger.LogWarning($"Validation failed for registration: {ex.Message}");
            var errors = ex.Errors.Select(e => e.ErrorMessage).ToArray();

            return BadRequest(new
            {
                statusCode = 400,
                message = "Validation failed",
                errors = errors.Any() ? errors : new[] { ex.Message }
            });
        }
        catch (Exception ex) when (ex.Message.Contains("already registered") || ex.Message.Contains("already exists"))
        {
            _logger.LogWarning($"Registration conflict: {ex.Message}");
            return Conflict(new
            {
                statusCode = 409,
                message = ex.Message
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Registration failed for: {command.Email}");
            return StatusCode(500, new
            {
                statusCode = 500,
                message = "An error occurred while processing your request",
                debug = _environment.IsDevelopment() ? ex.Message : null
            });
        }
    }

    [HttpPost("login")]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(object), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(object), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(object), StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> Login([FromBody] LoginCommand command)
    {
        try
        {
            _logger.LogInformation($"Login attempt for: {command.Email}");

            // Normalize email for case-insensitive comparison
            command.Email = command.Email?.Trim().ToLowerInvariant() ?? string.Empty;
            command.IpAddress = HttpContext.Connection.RemoteIpAddress?.ToString();
            command.DeviceInfo = Request.Headers["User-Agent"].ToString();

            var result = await _mediator.Send(command);

            SetRefreshTokenCookie(result.RefreshToken, command.RememberMe);

            return Ok(new
            {
                statusCode = 200,
                message = "Login successful",
                data = new
                {
                    accessToken = result.AccessToken,
                    refreshToken = result.RefreshToken,
                    expiresIn = result.ExpiresIn,
                    user = result.User
                }
            });
        }
        catch (ValidationException ex)
        {
            var errors = ex.Errors.Select(e => e.ErrorMessage).ToArray();

            return BadRequest(new
            {
                statusCode = 400,
                message = "Validation failed",
                errors = errors.Any() ? errors : new[] { ex.Message }
            });
        }
        catch (Exception ex) when (ex.Message.Contains("Account is locked", StringComparison.OrdinalIgnoreCase))
        {
            return Unauthorized(new
            {
                statusCode = 401,
                message = ex.Message,
                isLocked = true
            });
        }
        catch (Exception ex) when (ex.Message.Contains("Invalid email or password", StringComparison.OrdinalIgnoreCase))
        {
            return Unauthorized(new
            {
                statusCode = 401,
                message = "Invalid email or password"
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Login failed for: {command.Email}");
            return StatusCode(500, new
            {
                statusCode = 500,
                message = "An error occurred while processing your request"
            });
        }
    }

    // REMOVED: VerifyEmail endpoint - No longer needed
    // REMOVED: ResendVerification endpoint - No longer needed

    [HttpPost("refresh-token")]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(object), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(object), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> RefreshToken([FromBody] RefreshTokenCommand? command = null)
    {
        try
        {
            var refreshToken = command?.RefreshToken ?? Request.Cookies["refreshToken"];

            if (string.IsNullOrWhiteSpace(refreshToken))
            {
                return Unauthorized(new
                {
                    statusCode = 401,
                    message = "Refresh token is required"
                });
            }

            var refreshCommand = new RefreshTokenCommand { RefreshToken = refreshToken };
            var result = await _mediator.Send(refreshCommand);

            SetRefreshTokenCookie(result.RefreshToken, true);

            return Ok(new
            {
                statusCode = 200,
                message = "Token refreshed successfully",
                data = new
                {
                    accessToken = result.AccessToken,
                    refreshToken = result.RefreshToken,
                    expiresIn = result.ExpiresIn
                }
            });
        }
        catch (ValidationException ex)
        {
            return BadRequest(new
            {
                statusCode = 400,
                message = "Validation failed",
                errors = ex.Errors.Select(e => e.ErrorMessage)
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Refresh token failed");
            return Unauthorized(new
            {
                statusCode = 401,
                message = "Invalid or expired refresh token"
            });
        }
    }

    [HttpPost("logout")]
    [Authorize]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    public async Task<IActionResult> Logout()
    {
        try
        {
            // Delete the refresh token cookie
            Response.Cookies.Delete("refreshToken", new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Strict
            });

            _logger.LogInformation($"User logged out successfully");

            return Ok(new
            {
                statusCode = 200,
                message = "Logged out successfully"
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Logout failed");
            return StatusCode(500, new
            {
                statusCode = 500,
                message = "An error occurred while processing your request"
            });
        }
    }

    [HttpGet("ping")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    public IActionResult Ping()
    {
        return Ok(new
        {
            statusCode = 200,
            message = "API is working!",
            timestamp = DateTime.UtcNow,
            environment = _environment.EnvironmentName,
            version = "1.0.0"
        });
    }

    [HttpGet("me")]
    [Authorize]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetCurrentUser()
    {
        try
        {
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
            {
                return Unauthorized(new
                {
                    statusCode = 401,
                    message = "User not authenticated"
                });
            }

            var user = await _userRepository.GetByIdAsync(Guid.Parse(userId));
            if (user == null)
            {
                return NotFound(new
                {
                    statusCode = 404,
                    message = "User not found"
                });
            }

            return Ok(new
            {
                statusCode = 200,
                message = "User retrieved successfully",
                data = new
                {
                    id = user.Id,
                    email = user.Email,
                    firstName = user.FirstName,
                    lastName = user.LastName,
                    role = user.Role,
                    isEmailVerified = user.IsEmailVerified,
                    createdAt = user.CreatedAt
                }
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to get current user");
            return StatusCode(500, new
            {
                statusCode = 500,
                message = "An error occurred while retrieving user information"
            });
        }
    }

    private void SetRefreshTokenCookie(string refreshToken, bool rememberMe)
    {
        var cookieOptions = new CookieOptions
        {
            HttpOnly = true,
            Secure = _environment.IsProduction(),
            SameSite = SameSiteMode.Strict,
            Expires = rememberMe ? DateTime.UtcNow.AddDays(7) : DateTime.UtcNow.AddHours(24),
            Path = "/",
            Domain = _configuration["Cookie:Domain"]
        };

        if (_environment.IsDevelopment())
        {
            cookieOptions.Secure = false;
        }

        Response.Cookies.Append("refreshToken", refreshToken, cookieOptions);
    }
}

public class ResendVerificationRequest
{
    public string Email { get; set; } = string.Empty;
}