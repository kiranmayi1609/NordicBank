
namespace NordicBank.Api.DTOs;

// Defines the transaction information returned by the API.
public class TransactionResponseDto
{
    public int TransactionId { get; set; }
    public int AccountId { get; set; }
    public decimal Amount { get; set; }
    public string TransactionType { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime CreatedAt { get; set; }
}
