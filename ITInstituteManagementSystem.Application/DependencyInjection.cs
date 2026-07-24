using FluentValidation;
using ITInstituteManagementSystem.Application.Features.Authentication.Commands;
using Microsoft.Extensions.DependencyInjection;
using System.Reflection;

namespace ITInstituteManagementSystem.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        // Register MediatR
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(Assembly.GetExecutingAssembly()));

        // Register FluentValidation validators manually
        services.AddScoped<IValidator<RegisterCommand>, RegisterCommandValidator>();

        // Or register all validators from assembly
        // services.AddValidatorsFromAssembly(Assembly.GetExecutingAssembly());

        return services;
    }
}