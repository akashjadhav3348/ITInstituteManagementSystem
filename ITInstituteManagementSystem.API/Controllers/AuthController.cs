using FluentValidation;
using ITInstituteManagementSystem.Application.Features.Authentication.Commands;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace ITInstituteManagementSystem.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IMediator _mediator;
    private readonly ILogger<AuthController> _logger;

    public AuthController(IMediator mediator, ILogger<AuthController> logger)
    {
        _mediator = mediator;
        _logger = logger;
    }

    [HttpPost("register")]
    [ProducesResponseType(typeof(RegisterResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(object), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(object), StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Register([FromBody] RegisterCommand command)
    {
        try
        {
            _logger.LogInformation($"Registration attempt for: {command.Email}");

            var result = await _mediator.Send(command);

            return StatusCode(StatusCodes.Status201Created, new
            {
                statusCode = 201,
                message = "User registered successfully. Please check your email for activation link.",
                data = new
                {
                    userId = result.UserId,
                    email = result.Email,
                    isEmailVerified = result.IsEmailVerified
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
        catch (Exception ex) when (ex.Message.Contains("already registered"))
        {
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
                message = "An error occurred while processing your request"
            });
        }
    }
}