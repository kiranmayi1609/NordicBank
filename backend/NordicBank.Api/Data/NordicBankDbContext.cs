
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Models;

namespace NordicBank.Api.Data;

public class NordicBankDbContext
    : IdentityDbContext<User, IdentityRole<int>, int>
{
    public NordicBankDbContext(
        DbContextOptions<NordicBankDbContext> options)
        : base(options)
    {
    }

    public DbSet<Account> Accounts { get; set; }

    public DbSet<Transaction> Transactions { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Preserve the existing Users table and primary key column.
        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("Users");

            entity.Property(user => user.Id)
                .HasColumnName("UserId");

            entity.Property(user => user.FullName)
                .IsRequired()
                .HasMaxLength(150);

            entity.Property(user => user.Email)
                .HasMaxLength(256);

            entity.HasIndex(user => user.Email)
                .IsUnique();
        });

        // User - Account relationship
        modelBuilder.Entity<User>()
            .HasMany(user => user.Accounts)
            .WithOne(account => account.User)
            .HasForeignKey(account => account.UserId);

        // Account - Transaction relationship
        modelBuilder.Entity<Account>()
            .HasMany(account => account.Transactions)
            .WithOne(transaction => transaction.Account)
            .HasForeignKey(transaction => transaction.AccountId);

        // Unique account number
        modelBuilder.Entity<Account>()
            .HasIndex(account => account.AccountNumber)
            .IsUnique();

        // Money precision
        modelBuilder.Entity<Account>()
            .Property(account => account.Balance)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Transaction>()
            .Property(transaction => transaction.Amount)
            .HasPrecision(18, 2);
    }
}
