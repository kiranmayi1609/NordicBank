
using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Data;

namespace NordicBank.Api.Services;

// Handles account balance calculations.
public class BalanceService
{
    private readonly NordicBankDbContext _context;

    public BalanceService(NordicBankDbContext context)
    {
        _context = context;
    }

    // Calculate an account balance using its transactions.
    public async Task<decimal?> CalculateBalanceAsync(int accountId)
    {
        var accountExists = await _context.Accounts
            .AnyAsync(account => account.AccountId == accountId);

        if (!accountExists)
        {
            return null;
        }

        var balance = await _context.Transactions
            .Where(transaction => transaction.AccountId == accountId)
            .SumAsync(transaction =>
                transaction.TransactionType == "Deposit"
                    ? transaction.Amount
                    : transaction.TransactionType == "Withdrawal"
                        ? -transaction.Amount
                        : 0m);

        return balance;
    }
}
