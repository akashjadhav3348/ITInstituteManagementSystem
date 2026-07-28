using ITInstituteManagementSystem.Application.Common.Interfaces;
using ITInstituteManagementSystem.Infrastructure.Email;
using ITInstituteManagementSystem.Infrastructure.Security;
using Microsoft.Extensions.DependencyInjection;

namespace ITInstituteManagementSystem.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructureServices(this IServiceCollection services)
    {
        // Register concrete implementations with their interfaces
        services.AddScoped<IPasswordHasher, PasswordHasher>();
        services.AddScoped<IEmailService, EmailService>();
        services.AddScoped<EmailTemplateService, EmailTemplateService>();
        services.AddScoped<IJwtTokenGenerator, JwtTokenGenerator>();
        return services;
    }
}