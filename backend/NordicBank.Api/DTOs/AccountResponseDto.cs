namespace NordicBank.Api.DTOs;

// Defines the account information returned by the API.
public class AccountResponseDto
{
    public int AccountId { get; set; }
    public int UserId { get; set; }
    public string AccountNumber { get; set; } = string.Empty;
    public decimal Balance { get; set; }
    public string Currency { get; set; } = "EUR";
    public DateTime CreatedAt { get; set; }
}