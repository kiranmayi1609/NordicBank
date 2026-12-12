
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace NordicBank.Api.Data;

public class NordicBankDbContextFactory
    : IDesignTimeDbContextFactory<NordicBankDbContext>
{
    public NordicBankDbContext CreateDbContext(string[] args)
    {
        var configuration = new ConfigurationBuilder()
            .SetBasePath(Directory.GetCurrentDirectory())
            .AddJsonFile("appsettings.json", optional: false)
            .AddJsonFile(
                "appsettings.Development.json",
                optional: true)
            .AddUserSecrets<NordicBankDbContextFactory>(
                optional: true)
            .AddEnvironmentVariables()
            .Build();

        var connectionString =
            configuration.GetConnectionString("NordicBank");

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                "NordicBank connection string was not found.");
        }

        var optionsBuilder =
            new DbContextOptionsBuilder<NordicBankDbContext>();

        optionsBuilder.UseNpgsql(connectionString);

        return new NordicBankDbContext(optionsBuilder.Options);
    }
}
