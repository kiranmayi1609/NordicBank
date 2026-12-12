
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Identity;

namespace NordicBank.Api.Models;

public class User : IdentityUser<int>
{
    // Identity uses Id as its primary key.
    [NotMapped]
    public int UserId
    {
        get => Id;
        set => Id = value;
    }

    public string FullName { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public bool IsActive { get; set; } = true;

    public ICollection<Account> Accounts { get; set; } = new List<Account>();
}
