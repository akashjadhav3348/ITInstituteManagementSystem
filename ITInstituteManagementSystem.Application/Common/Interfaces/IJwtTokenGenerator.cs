namespace ITInstituteManagementSystem.Application.Common.Interfaces;

public interface IJwtTokenGenerator
{
    string GenerateAccessToken(Domain.Entities.User user, List<string> permissions);
    string GenerateRefreshToken();
}