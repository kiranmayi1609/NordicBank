using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Data;
using NordicBank.Api.DTOs;

namespace NordicBank.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransactionsController:ControllerBase
{
  private readonly NordicBankDbContext _context;

  //Inject the database context 
  public TransactionsController(NordicBankDbContext context)
  {
    _context=context;

  }

  //Retrieve all transactions from the database 
  [HttpGet]
  public async Task<ActionResult<IEnumerable<TransactionResponseDto>>>GetTransactions()
  {
    var transactions= await _context.Transactions.
    AsNoTracking()
    .OrderByDescending(transaction=>transaction.CreatedAt)
    .Select(transaction=>new TransactionResponseDto
    {
        TransactionId = transaction.TransactionId,
        AccountId = transaction.AccountId,
        Amount = transaction.Amount,
        TransactionType = transaction.TransactionType,
        Description = transaction .Description,
        CreatedAt = transaction.CreatedAt
    })
    .ToListAsync();
    return Ok(transactions);
  }

  //Retrieve a specific transaction using its Id 
  [HttpGet("{id:int}")]

  public async Task<ActionResult<TransactionResponseDto>> GetTransactions(int id)
  {
    var transaction = await _context.Transactions
    .AsNoTracking()
    .Where(transaction => transaction.TransactionId == id )
    .Select(transaction => new TransactionResponseDto
    {
        TransactionId = transaction.TransactionId,
        AccountId = transaction.AccountId,
        Amount = transaction.Amount,
        TransactionType = transaction.TransactionType,
        Description = transaction.Description,
        CreatedAt = transaction.CreatedAt
    })
    .FirstOrDefaultAsync();

    if(transaction==null)
    {
        return NotFound(new{
            message= $"Transaction with ID {id} was not found "
        });
    }
    return Ok(transaction);
  }
 //Retrieve all transactions belonging to a specific account 

 [HttpGet("account/{accountId:int}")]

 public async Task<ActionResult<IEnumerable<TransactionResponseDto>>> GetTransactionsByAccount(int accountId)
 {
    var accountExists = await _context.Accounts
      .AnyAsync(account=>account.AccountId == accountId);

      if(!accountExists)
      {
        return NotFound(new
        {
            message =$"Account with ID {accountId} was not found "
        });
      }

      var transactions = await _context.Transactions
      .AsNoTracking()
      .Where(transaction => transaction.AccountId == accountId)
      .OrderByDescending(transaction => transaction.CreatedAt)
      .select(transaction => new TransactionResponseDto
      {
        TransactionId = transaction.TransactionId,
        AccountId= transaction.AccountId,
        Amount= transaction.Amount,
        TransactionType=transaction.TransactionType,
        Description= transaction.Description,
        CreatedAt= transaction.CreatedAt
      }) .ToListAsync();

      return Ok(transactions);
 }


}