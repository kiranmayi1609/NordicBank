
using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Models;

namespace NordicBank.Api.Data;

public class NordicBankDbContext : DbContext
{
    public NordicBankDbContext(DbContextOptions<NordicBankDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }

    public DbSet<Account> Accounts { get; set; }

    public DbSet<Transaction> Transactions { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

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

        // Unique email
        modelBuilder.Entity<User>()
            .HasIndex(user => user.Email)
            .IsUnique();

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
