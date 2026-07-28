using MediatR;

namespace ITInstituteManagementSystem.Application.Features.Authentication.Commands;

public class RegisterCommand : IRequest<RegisterResponse>
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public bool AcceptTerms { get; set; }

    // Optional: For admin registration with secret key
    public string? AdminSecretKey { get; set; }

    // Optional: For phone number if needed
    public string? PhoneNumber { get; set; }
}