using ITInstituteManagementSystem.Domain.Common;
using ITInstituteManagementSystem.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace ITInstituteManagementSystem.Persistence.Context;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<RefreshToken> RefreshTokens { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // User Configuration
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.FirstName)
                .IsRequired()
                .HasMaxLength(50);
                
            entity.Property(e => e.LastName)
                .IsRequired()
                .HasMaxLength(50);
                
            entity.Property(e => e.Email)
                .IsRequired()
                .HasMaxLength(100);
                
            entity.Property(e => e.PasswordHash)
                .IsRequired();
                
            entity.Property(e => e.Role)
                .IsRequired()
                .HasMaxLength(20);
                
            entity.Property(e => e.PhoneNumber)
                .HasMaxLength(20);
                
            entity.Property(e => e.EmailVerificationToken)
                .HasMaxLength(500);
                
            entity.Property(e => e.EmailVerificationTokenExpiry)
                .HasColumnType("datetime2");
                
            entity.Property(e => e.AcceptTerms)
                .IsRequired();
                
            entity.Property(e => e.IsEmailVerified)
                .IsRequired()
                .HasDefaultValue(true);
                
            entity.Property(e => e.FailedLoginAttempts)
                .IsRequired()
                .HasDefaultValue(0);
                
            entity.Property(e => e.CreatedAt)
                .IsRequired()
                .HasDefaultValueSql("GETUTCDATE()");
                
            entity.Property(e => e.UpdatedAt)
                .IsRequired()
                .HasDefaultValueSql("GETUTCDATE()");
                
            entity.Property(e => e.IsDeleted)
                .IsRequired()
                .HasDefaultValue(false);

            // Indexes
            entity.HasIndex(e => e.Email)
                .IsUnique()
                .HasDatabaseName("IX_Users_Email");
                
            entity.HasIndex(e => e.PhoneNumber)
                .IsUnique()
                .HasDatabaseName("IX_Users_PhoneNumber")
                .HasFilter("[PhoneNumber] IS NOT NULL");
                
            entity.HasIndex(e => e.EmailVerificationToken)
                .HasDatabaseName("IX_Users_EmailVerificationToken");

            // Query filter to exclude soft-deleted records
            entity.HasQueryFilter(e => !e.IsDeleted);
        });

        // RefreshToken Configuration
        modelBuilder.Entity<RefreshToken>(entity =>
        {
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.TokenHash)
                .IsRequired()
                .HasMaxLength(256);
                
            entity.Property(e => e.ExpiryDate)
                .IsRequired()
                .HasColumnType("datetime2");
                
            entity.Property(e => e.IsRevoked)
                .IsRequired()
                .HasDefaultValue(false);
                
            entity.Property(e => e.DeviceInfo)
                .HasMaxLength(500);
                
            entity.Property(e => e.IpAddress)
                .HasMaxLength(50);
                
            entity.Property(e => e.RevokedReason)
                .HasMaxLength(500);
                
            entity.Property(e => e.CreatedAt)
                .IsRequired()
                .HasDefaultValueSql("GETUTCDATE()");
                
            entity.Property(e => e.UpdatedAt)
                .IsRequired()
                .HasDefaultValueSql("GETUTCDATE()");
                
            entity.Property(e => e.IsDeleted)
                .IsRequired()
                .HasDefaultValue(false);

            // Relationships
            entity.HasOne(e => e.User)
                .WithMany(u => u.RefreshTokens)
                .HasForeignKey(e => e.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // Indexes
            entity.HasIndex(e => e.TokenHash)
                .IsUnique()
                .HasDatabaseName("IX_RefreshTokens_TokenHash");
                
            entity.HasIndex(e => e.UserId)
                .HasDatabaseName("IX_RefreshTokens_UserId");
                
            entity.HasIndex(e => e.ExpiryDate)
                .HasDatabaseName("IX_RefreshTokens_ExpiryDate");
                
            entity.HasIndex(e => new { e.UserId, e.IsRevoked })
                .HasDatabaseName("IX_RefreshTokens_UserId_IsRevoked");

            // Query filter to exclude soft-deleted records
            entity.HasQueryFilter(e => !e.IsDeleted);
        });
    }

    public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var entries = ChangeTracker
            .Entries()
            .Where(e => e.Entity is BaseEntity && (
                e.State == EntityState.Added ||
                e.State == EntityState.Modified));

        foreach (var entityEntry in entries)
        {
            if (entityEntry.State == EntityState.Added)
            {
                ((BaseEntity)entityEntry.Entity).CreatedAt = DateTime.UtcNow;
            }
            
            ((BaseEntity)entityEntry.Entity).UpdatedAt = DateTime.UtcNow;
        }

        return await base.SaveChangesAsync(cancellationToken);
    }
}