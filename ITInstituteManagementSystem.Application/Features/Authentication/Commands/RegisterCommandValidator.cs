using FluentValidation;

namespace ITInstituteManagementSystem.Application.Features.Authentication.Commands;

public class RegisterCommandValidator : AbstractValidator<RegisterCommand>
{
    private readonly string[] _validRoles = { "student", "teacher", "admin" };

    public RegisterCommandValidator()
    {
        RuleFor(x => x.FirstName)
            .NotEmpty().WithMessage("First name is required")
            .MinimumLength(2).WithMessage("First name must be at least 2 characters")
            .MaximumLength(50).WithMessage("First name must not exceed 50 characters");

        RuleFor(x => x.LastName)
            .NotEmpty().WithMessage("Last name is required")
            .MinimumLength(2).WithMessage("Last name must be at least 2 characters")
            .MaximumLength(50).WithMessage("Last name must not exceed 50 characters");

        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("Email is required")
            .Matches(@"^[^@\s]+@[^@\s]+\.[^@\s]+$").WithMessage("Invalid email format")
            .MaximumLength(100).WithMessage("Email must not exceed 100 characters");

        RuleFor(x => x.Password)
            .NotEmpty().WithMessage("Password is required")
            .MinimumLength(8).WithMessage("Password must be at least 8 characters")
            .Matches(@"[A-Z]").WithMessage("Password must contain at least one uppercase letter")
            .Matches(@"[a-z]").WithMessage("Password must contain at least one lowercase letter")
            .Matches(@"\d").WithMessage("Password must contain at least one digit")
            .Matches(@"[@$!%*?&]").WithMessage("Password must contain at least one special character (@$!%*?&)")
            .MaximumLength(100).WithMessage("Password must not exceed 100 characters");

        // Role validation - case insensitive
        RuleFor(x => x.Role)
            .NotEmpty().WithMessage("Role is required")
            .Must(role => _validRoles.Contains(role?.ToLower() ?? string.Empty))
            .WithMessage($"Role must be one of: {string.Join(", ", _validRoles)}");

        // Admin secret key validation (only when role is admin)
        RuleFor(x => x.AdminSecretKey)
            .NotEmpty().WithMessage("Admin secret key is required for admin registration")
            .Must(key => key == "Nikita") // You can move this to appsettings
            .WithMessage("Invalid admin secret key")
            .When(x => x.Role?.ToLower() == "admin");

        // Phone number validation (optional)
        RuleFor(x => x.PhoneNumber)
            .Matches(@"^[0-9]{10}$").WithMessage("Phone number must be 10 digits")
            .When(x => !string.IsNullOrEmpty(x.PhoneNumber));

        RuleFor(x => x.AcceptTerms)
            .Must(accept => accept)
            .WithMessage("You must accept the terms and conditions");
    }
}