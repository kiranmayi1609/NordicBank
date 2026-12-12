
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Models;

namespace NordicBank.Api.Data;

public static class DataSeeder
{
    public static async Task SeedAsync(
        UserManager<User> userManager,
        NordicBankDbContext context)
    {
        const string demoEmail = "demo@nordicbank.com";
        const string demoPassword = "NordicDemo@2026!";

        // Check whether the demo user already exists.
        var user = await userManager.FindByEmailAsync(demoEmail);

        if (user == null)
        {
            // Create the demo user using ASP.NET Core Identity.
            user = new User
            {
                UserName = demoEmail,
                Email = demoEmail,
                FullName = "Demo User",
                EmailConfirmed = true,
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            var result = await userManager.CreateAsync(
                user,
                demoPassword);

            if (!result.Succeeded)
            {
                var errors = string.Join(
                    ", ",
                    result.Errors.Select(error => error.Description));

                throw new InvalidOperationException(
                    $"Failed to create demo user: {errors}");
            }
        }

        // Check whether demo accounts already exist.
        bool accountsExist = await context.Accounts
            .AnyAsync(account => account.UserId == user.Id);

        if (accountsExist)
        {
            return;
        }

        // Main demo account.
        var account = new Account
        {
            UserId = user.Id,
            AccountNumber = "1000000001",
            Balance = 1300.00m,
            Currency = "DKK",
            CreatedAt = DateTime.UtcNow,

            Transactions = new List<Transaction>
            {
                new Transaction
                {
                    Amount = 1500.00m,
                    TransactionType = "Deposit",
                    Description = "Initial sample deposit",
                    CreatedAt = DateTime.UtcNow
                },

                new Transaction
                {
                    Amount = 200.00m,
                    TransactionType = "Withdrawal",
                    Description = "Sample cash withdrawal",
                    CreatedAt = DateTime.UtcNow
                }
            }
        };

        // Savings demo account.
        var secondAccount = new Account
        {
            UserId = user.Id,
            AccountNumber = "1000000002",
            Balance = 500.00m,
            Currency = "DKK",
            CreatedAt = DateTime.UtcNow,

            Transactions = new List<Transaction>
            {
                new Transaction
                {
                    Amount = 500.00m,
                    TransactionType = "Deposit",
                    Description = "Savings account deposit",
                    CreatedAt = DateTime.UtcNow
                }
            }
        };

        // Save both accounts and their transactions.
        context.Accounts.AddRange(account, secondAccount);

        await context.SaveChangesAsync();
    }
}
