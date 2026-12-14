
namespace NordicBank.Api.DTOs.Auth;

public class AuthResponseDto
{
    public string Message { get; set; } = string.Empty;

    public string? Token { get; set; }

    public DateTime? ExpiresAt { get; set; }

    public int UserId { get; set; }

    public string Email { get; set; } = string.Empty;
}