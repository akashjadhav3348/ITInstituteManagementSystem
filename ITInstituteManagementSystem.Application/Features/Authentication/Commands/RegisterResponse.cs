namespace ITInstituteManagementSystem.Application.Features.Authentication.Commands;

public class RegisterResponse
{
    public Guid UserId { get; set; }
    public string Email { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public bool IsEmailVerified { get; set; }
    public string Message { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public bool RequiresEmailVerification { get; set; } = true;

    // Optional: Include this only if you want auto-login after registration
    public string? AccessToken { get; set; }
    public string? RefreshToken { get; set; }
    public int? TokenExpiresIn { get; set; }
}