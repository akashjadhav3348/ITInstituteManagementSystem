namespace ITInstituteManagementSystem.Application.Features.Authentication.Commands;

public class RegisterResponse
{
    public Guid UserId { get; set; }
    public string Email { get; set; } = string.Empty;
    public bool IsEmailVerified { get; set; }
    public string Message { get; set; } = string.Empty;
}