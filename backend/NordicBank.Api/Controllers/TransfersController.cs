
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Data;
using NordicBank.Api.DTOs;
using NordicBank.Api.Models;

namespace NordicBank.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransfersController : ControllerBase
{
    private readonly NordicBankDbContext _context;

    public TransfersController(NordicBankDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> CreateTransfer(
        [FromBody] TransferRequestDto request)
    {
        if (request.FromAccountId == request.ToAccountId)
        {
            return BadRequest(new
            {
                message = "You cannot transfer to the same account."
            });
        }

        if (request.Amount <= 0)
        {
            return BadRequest(new
            {
                message = "Transfer amount must be greater than zero."
            });
        }

        await using var dbTransaction =
            await _context.Database.BeginTransactionAsync(
                System.Data.IsolationLevel.Serializable);

        try
        {
            var fromAccount = await _context.Accounts
                .FirstOrDefaultAsync(a =>
                    a.AccountId == request.FromAccountId);

            var toAccount = await _context.Accounts
                .FirstOrDefaultAsync(a =>
                    a.AccountId == request.ToAccountId);

            if (fromAccount == null || toAccount == null)
            {
                return NotFound(new
                {
                    message = "Source or destination account was not found."
                });
            }

            if (fromAccount.Currency != toAccount.Currency)
            {
                return BadRequest(new
                {
                    message = "Transfers between different currencies are not supported."
                });
            }

            if (fromAccount.Balance < request.Amount)
            {
                return BadRequest(new
                {
                    message = "Insufficient account balance."
                });
            }

            fromAccount.Balance -= request.Amount;
            toAccount.Balance += request.Amount;

            var outgoingTransaction = new Transaction
            {
                AccountId = fromAccount.AccountId,
                Amount = request.Amount,
                TransactionType = "TransferOut",
                Description = request.Reference ?? "Internal transfer"
            };

            var incomingTransaction = new Transaction
            {
                AccountId = toAccount.AccountId,
                Amount = request.Amount,
                TransactionType = "TransferIn",
                Description = request.Reference ?? "Internal transfer"
            };

            _context.Transactions.AddRange(
                outgoingTransaction,
                incomingTransaction);

            await _context.SaveChangesAsync();
            await dbTransaction.CommitAsync();

            return Ok(new
            {
                message = "Transfer completed successfully.",
                amount = request.Amount,
                fromAccountId = fromAccount.AccountId,
                toAccountId = toAccount.AccountId
            });
        }
        catch
        {
            await dbTransaction.RollbackAsync();
            throw;
        }
    }
}
