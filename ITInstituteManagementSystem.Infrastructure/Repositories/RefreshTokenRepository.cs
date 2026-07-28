using ITInstituteManagementSystem.Application.Common.Interfaces;
using ITInstituteManagementSystem.Domain.Entities;
using ITInstituteManagementSystem.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace ITInstituteManagementSystem.Persistence.Repositories;

public class RefreshTokenRepository : IRefreshTokenRepository
{
    private readonly ApplicationDbContext _context;

    public RefreshTokenRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<RefreshToken?> GetByTokenHashAsync(string tokenHash, CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrEmpty(tokenHash))
            return null;

        return await _context.RefreshTokens
            .Include(rt => rt.User)
            .FirstOrDefaultAsync(rt => rt.TokenHash == tokenHash && !rt.IsDeleted, cancellationToken);
    }

    public async Task<IEnumerable<RefreshToken>> GetByUserIdAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        return await _context.RefreshTokens
            .Where(rt => rt.UserId == userId && !rt.IsDeleted)
            .OrderByDescending(rt => rt.CreatedAt)
            .ToListAsync(cancellationToken);
    }

    public async Task<IEnumerable<RefreshToken>> GetActiveByUserIdAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        return await _context.RefreshTokens
            .Where(rt => rt.UserId == userId && !rt.IsRevoked && rt.ExpiryDate > DateTime.UtcNow && !rt.IsDeleted)
            .OrderByDescending(rt => rt.CreatedAt)
            .ToListAsync(cancellationToken);
    }

    public async Task<RefreshToken> AddAsync(RefreshToken refreshToken, CancellationToken cancellationToken = default)
    {
        refreshToken.Id = Guid.NewGuid();
        refreshToken.CreatedAt = DateTime.UtcNow;
        refreshToken.UpdatedAt = DateTime.UtcNow;
        refreshToken.IsDeleted = false;

        await _context.RefreshTokens.AddAsync(refreshToken, cancellationToken);
        return refreshToken;
    }

    public async Task<RefreshToken> UpdateAsync(RefreshToken refreshToken, CancellationToken cancellationToken = default)
    {
        refreshToken.UpdatedAt = DateTime.UtcNow;
        _context.RefreshTokens.Update(refreshToken);
        return await Task.FromResult(refreshToken);
    }

    public async Task RevokeAsync(string tokenHash, string reason, CancellationToken cancellationToken = default)
    {
        var refreshToken = await GetByTokenHashAsync(tokenHash, cancellationToken);
        if (refreshToken != null)
        {
            refreshToken.IsRevoked = true;
            refreshToken.RevokedAt = DateTime.UtcNow;
            refreshToken.RevokedReason = reason;
            refreshToken.UpdatedAt = DateTime.UtcNow;
            await UpdateAsync(refreshToken, cancellationToken);
        }
    }

    public async Task RevokeAllForUserAsync(Guid userId, string reason, CancellationToken cancellationToken = default)
    {
        var refreshTokens = await _context.RefreshTokens
            .Where(rt => rt.UserId == userId && !rt.IsRevoked && !rt.IsDeleted)
            .ToListAsync(cancellationToken);

        foreach (var token in refreshTokens)
        {
            token.IsRevoked = true;
            token.RevokedAt = DateTime.UtcNow;
            token.RevokedReason = reason;
            token.UpdatedAt = DateTime.UtcNow;
        }

        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task CleanExpiredTokensAsync(CancellationToken cancellationToken = default)
    {
        var expiredTokens = await _context.RefreshTokens
            .Where(rt => rt.ExpiryDate < DateTime.UtcNow && !rt.IsDeleted)
            .ToListAsync(cancellationToken);

        if (expiredTokens.Any())
        {
            foreach (var token in expiredTokens)
            {
                token.IsRevoked = true;
                token.RevokedAt = DateTime.UtcNow;
                token.RevokedReason = "Token expired";
                token.UpdatedAt = DateTime.UtcNow;
                // Optionally soft delete or keep for history
                // token.IsDeleted = true;
            }

            await _context.SaveChangesAsync(cancellationToken);
        }
    }

    public async Task<bool> IsTokenValidAsync(string tokenHash, CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrEmpty(tokenHash))
            return false;

        var token = await _context.RefreshTokens
            .FirstOrDefaultAsync(rt => rt.TokenHash == tokenHash && !rt.IsDeleted, cancellationToken);

        if (token == null)
            return false;

        return !token.IsRevoked && token.ExpiryDate > DateTime.UtcNow;
    }
}