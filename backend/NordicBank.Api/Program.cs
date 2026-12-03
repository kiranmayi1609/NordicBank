using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Data;
using NordicBank.Api.Services;


var builder = WebApplication.CreateBuilder(args);

//Register database connection 
builder.Services.AddDbContext<NordicBankDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("NordicBank")));
//Register API controllers 
builder.Services.AddControllers();

builder.Services.AddScoped<BalanceService>();

// Add services to the container.

builder.Services.AddOpenApi();
//Register swagger 
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();



var app = builder.Build();

using (var scope=app.Services.CreateScope())
{
    var dbContext= scope.ServiceProvider
    .GetRequiredService<NordicBankDbContext>();

    await DataSeeder.SeedAsync(dbContext);

}

// Configure the HTTP request pipeline.
// Enable swagger in development 
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();

}
app.UseHttpsRedirection();

//Map controller routes 
app.MapControllers();

app.Run();

