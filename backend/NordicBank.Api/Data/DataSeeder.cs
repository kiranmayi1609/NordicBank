using Microsoft.EntityFrameworkCore;
using NordicBank.Api.Models;
using NordicBank.Api.Data;


namespace NordicBank.Api.Data;

public static class DataSeeder 
{
    public static async Task SeedAsync(NordicBankDbContext context)
    {
        const string demoEmail="demo@nordicbank.com";

        //prevent duplicate sample data when the application restarts
        bool userExists= await context.Users
         .AnyAsync(user=>user.Email==demoEmail);

         if(userExists){
            return ;
         }
         var user= new User
         {
            FullName ="Demo User",
            Email=demoEmail,
            //placeholder only.Replace with real password hash 
            //When authentication is implemneted in  Milestone 6 
            PasswordHash="DEMO_HASH_NOT_FOR_AUTHENTICATION",

            IsActive=true
         };
         var account= new Account 
         {
            AccountNumber="1000000001",
            Balance=1300.00m,
            Currency="DKK",

            Transactions= new List<Transaction>
            {
                new Transaction
                {
                    Amount=1500.00m,
                    TransactionType="Deposit",
                    Description="Initial sample deposit"

                },
                new Transaction
                {
                    Amount=200.00m,
                    TransactionType="Withdrawal",
                    Description="Sample cash withdrawl"
                }
            }
         };

         var secondAccount= new Account
         {
            AccountNumber="1000000002",
            Balance=500.00m,
            Currency="DKK",

            Transactions= new List<Transaction>
            {
                new Transaction
                {
                    Amount=500.00m,
                    TransactionType="Deposit",
                    Description="Savings account deposit"
                }
            }
         };

         user.Accounts.Add(account);
         user.Accounts.Add(secondAccount);

         context.Users.Add(user);

         await context.SaveChangesAsync();
    }
}