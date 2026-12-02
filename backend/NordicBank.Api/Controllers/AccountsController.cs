
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Data;
using NordicBank.Api.DTOs;

namespace NordicBank.Api.Controllers;

// Handles account-related API requests.
[ApiController]
[Route("api/[controller]")]
public class AccountsController : ControllerBase
{
    private readonly NordicBankDbContext _context;

    // Inject the database context.
    public AccountsController(NordicBankDbContext context)
    {
        _context = context;
    }

    // GET: api/accounts
    // Retrieve all accounts from the database.
    [HttpGet]
    public async Task<ActionResult<IEnumerable<AccountResponseDto>>> GetAccounts()
    {
        var accounts = await _context.Accounts
            .AsNoTracking()
            .Select(account => new AccountResponseDto
            {
                AccountId = account.AccountId,
                UserId = account.UserId,
                AccountNumber = account.AccountNumber,
                Balance = account.Balance,
                Currency = account.Currency,
                CreatedAt = account.CreatedAt
            })
            .ToListAsync();

        return Ok(accounts);
    }

    // GET: api/accounts/{id}
    // Retrieve a specific account using its ID.
    [HttpGet("{id:int}")]
    public async Task<ActionResult<AccountResponseDto>> GetAccount(int id)
    {
        var account = await _context.Accounts
            .AsNoTracking()
            .Where(account => account.AccountId == id)
            .Select(account => new AccountResponseDto
            {
                AccountId = account.AccountId,
                UserId = account.UserId,
                AccountNumber = account.AccountNumber,
                Balance = account.Balance,
                Currency = account.Currency,
                CreatedAt = account.CreatedAt
            })
            .FirstOrDefaultAsync();

        // Return 404 if the account does not exist.
        if (account == null)
        {
            return NotFound(new
            {
                message = $"Account with ID {id} was not found."
            });
        }

        // Return account details if found.
        return Ok(account);
    }
}
