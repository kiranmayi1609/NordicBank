
using Microsoft.AspNetCore.Mvc;
using NordicBank.Api.Services;

namespace NordicBank.Api.Controllers;

// Handles account balance requests.
[ApiController]
[Route("api/[controller]")]
public class BalanceController : ControllerBase
{
    private readonly BalanceService _balanceService;

    public BalanceController(BalanceService balanceService)
    {
        _balanceService = balanceService;
    }

    // GET: api/balance/1
    [HttpGet("{accountId:int}")]
    public async Task<IActionResult> GetBalance(int accountId)
    {
        var balance = await _balanceService
            .CalculateBalanceAsync(accountId);

        if (balance == null)
        {
            return NotFound(new
            {
                message = $"Account with ID {accountId} was not found."
            });
        }

        return Ok(new
        {
            AccountId = accountId,
            Balance = balance,
            Currency = "EUR"
        });
    }
}
