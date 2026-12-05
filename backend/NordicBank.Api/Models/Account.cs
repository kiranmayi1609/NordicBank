
namespace NordicBank.Api.Models;

public class Account
{
    public int AccountId { get; set; }

    public int UserId { get; set; }

    public string AccountNumber { get; set; } = string.Empty;

    public decimal Balance { get; set; }

    public string Currency { get; set; } = "EUR";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Relationship with User
    public User User { get; set; } = null!;

    // One account can have many transactions
    public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
}
