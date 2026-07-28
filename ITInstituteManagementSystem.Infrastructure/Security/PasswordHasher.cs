using ITInstituteManagementSystem.Application.Common.Interfaces;
using Microsoft.AspNetCore.Identity;
namespace ITInstituteManagementSystem.Infrastructure.Security;

public class PasswordHasher : IPasswordHasher
{
    public string HashPassword(string password)
    {
        // BCrypt.Net.BCrypt.HashPassword (static method)
        return BCrypt.Net.BCrypt.HashPassword(password, workFactor: 12);
    }

    public bool VerifyPassword(string password, string hash)
    {
        // BCrypt.Net.BCrypt.Verify (static method)
        return BCrypt.Net.BCrypt.Verify(password, hash);
    }
}