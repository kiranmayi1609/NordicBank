
import { useEffect, useState } from "react";
import type { Account } from "../types/types";
import { getAccounts } from "../services/api";

function AccountSummary() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAccounts() {
      try {
        const data = await getAccounts();
        setAccounts(data);
      } catch {
        setError("Unable to load account information.");
      } finally {
        setLoading(false);
      }
    }

    loadAccounts();
  }, []);

  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0
  );

  const formatMoney = (amount: number, currency = "EUR") =>
    new Intl.NumberFormat("en-IE", {
      style: "currency",
      currency,
    }).format(amount);

  if (loading) {
    return <p className="text-slate-500">Loading account summary...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Total balance */}
        <div className="rounded-2xl bg-[#10243A] p-6 text-white shadow-sm">
          <p className="text-sm text-slate-300">Total Balance</p>
          <h2 className="mt-4 text-3xl font-bold">
            {formatMoney(totalBalance)}
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            Across your demo accounts
          </p>
        </div>

        {/* Total accounts */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total Accounts</p>
          <h2 className="mt-4 text-3xl font-bold text-[#10243A]">
            {accounts.length}
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            Your available demo accounts
          </p>
        </div>
      </div>

      {/* Individual accounts */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-[#10243A]">
          Your Accounts
        </h2>

        {accounts.length === 0 ? (
          <p className="rounded-xl bg-white p-5 text-slate-500">
            No accounts found.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {accounts.map((account) => (
              <div
                key={account.accountId}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm text-slate-500">
                  Account Number
                </p>
                <p className="mt-2 font-semibold text-[#10243A]">
                  {account.accountNumber}
                </p>

                <p className="mt-5 text-sm text-slate-500">
                  Available Balance
                </p>
                <p className="mt-2 text-2xl font-bold text-teal-700">
                  {formatMoney(account.balance, account.currency)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AccountSummary;
