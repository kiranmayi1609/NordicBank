
import { useState } from "react";

type Account = {
  accountId: number;
  accountNumber: string;
  name: string;
  balance: number;
  currency: string;
};

type TransferResponse = {
  message?: string;
  amount?: number;
};

const accounts: Account[] = [
  {
    accountId: 1,
    accountNumber: "1000000001",
    name: "Main Account",
    balance: 1300,
    currency: "DKK",
  },
  {
    accountId: 2,
    accountNumber: "1000000002",
    name: "Savings Account",
    balance: 500,
    currency: "DKK",
  },
];

function Transfer() {
  const [fromAccount, setFromAccount] = useState("1000000001");
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");

  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  const selectedAccount = accounts.find(
    (account) => account.accountNumber === fromAccount
  );

  const destinationAccount = accounts.find(
    (account) => account.accountNumber === toAccount.trim()
  );

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("da-DK", {
      style: "currency",
      currency: "DKK",
    }).format(value);

  const handleTransfer = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    const transferAmount = Number(amount);

    // Validate source account.
    if (!selectedAccount) {
      setError("Please select a valid source account.");
      return;
    }

    // Validate destination account.
    if (!toAccount.trim()) {
      setError("Please enter a destination account number.");
      return;
    }

    if (!destinationAccount) {
      setError("The destination account does not exist.");
      return;
    }

    // Prevent transferring to the same account.
    if (toAccount.trim() === fromAccount) {
      setError("Source and destination accounts must be different.");
      return;
    }

    // Validate amount.
    if (!Number.isFinite(transferAmount) || transferAmount <= 0) {
      setError("Please enter a valid transfer amount greater than zero.");
      return;
    }

    if (!Number.isSafeInteger(Math.round(transferAmount * 100)) ||
        Math.round(transferAmount * 100) / 100 !== transferAmount) {
      setError("Please enter an amount with no more than two decimal places.");
      return;
    }

    // Check available balance.
    if (transferAmount > selectedAccount.balance) {
      setError("Insufficient demo account balance.");
      return;
    }

    // Check currencies.
    if (selectedAccount.currency !== destinationAccount.currency) {
      setError("Transfers between different currencies are not supported.");
      return;
    }

    // Frontend demo preview only.
    // No backend request or money movement happens here.
    setConfirmed(true);
  };

  const resetForm = () => {
    setToAccount("");
    setAmount("");
    setReference("");
    setError("");
    setConfirmed(false);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
          Payments
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#10243A]">
          Internal Transfer
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Transfer funds between demo accounts securely.
        </p>
      </div>

      {confirmed ? (
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-3xl text-teal-700">
            ✓
          </div>

          <h2 className="mt-5 text-2xl font-bold text-[#10243A]">
            Transfer details confirmed
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Your demo transfer preview has been created.
            No money has been moved.
          </p>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6 text-left">
            <div className="flex justify-between border-b border-slate-200 py-3">
              <span className="text-sm text-slate-500">From</span>
              <span className="text-sm font-semibold text-[#10243A]">
                {selectedAccount?.name}
              </span>
            </div>

            <div className="flex justify-between border-b border-slate-200 py-3">
              <span className="text-sm text-slate-500">To</span>
              <span className="text-sm font-semibold text-[#10243A]">
                {destinationAccount?.name}
              </span>
            </div>

            <div className="flex justify-between border-b border-slate-200 py-3">
              <span className="text-sm text-slate-500">Amount</span>
              <span className="text-lg font-bold text-teal-700">
                {formatCurrency(Number(amount))}
              </span>
            </div>

            <div className="flex justify-between py-3">
              <span className="text-sm text-slate-500">Reference</span>
              <span className="text-sm font-medium text-[#10243A]">
                {reference || "Internal transfer"}
              </span>
            </div>
          </div>

          <button
            onClick={resetForm}
            className="mt-8 w-full rounded-xl bg-[#10243A] px-6 py-3 font-semibold text-white transition hover:bg-teal-800"
          >
            Make another transfer
          </button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <form
            onSubmit={handleTransfer}
            className="space-y-6 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 lg:col-span-2"
          >
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#10243A]">
                From account
              </label>

              <select
                value={fromAccount}
                onChange={(event) => {
                  setFromAccount(event.target.value);
                  setError("");
                }}
                disabled={loading}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-600"
              >
                {accounts.map((account) => (
                  <option
                    key={account.accountId}
                    value={account.accountNumber}
                  >
                    {account.name} - {account.accountNumber}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#10243A]">
                Destination account number
              </label>

              <input
                type="text"
                value={toAccount}
                onChange={(event) => {
                  setToAccount(event.target.value);
                  setError("");
                }}
                placeholder="Enter destination account number"
                disabled={loading}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#10243A]">
                Transfer amount (DKK)
              </label>

              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(event) => {
                  setAmount(event.target.value);
                  setError("");
                }}
                placeholder="0.00"
                disabled={loading}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#10243A]">
                Reference (optional)
              </label>

              <input
                type="text"
                value={reference}
                onChange={(event) => {
                  setReference(event.target.value);
                  setError("");
                }}
                maxLength={100}
                placeholder="e.g. Monthly savings"
                disabled={loading}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-600"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#10243A] to-teal-700 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Processing..." : "Review transfer"}
            </button>
          </form>

          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#10243A] to-teal-700 p-6 text-white shadow-lg">
              <p className="text-sm text-teal-100">
                Available balance
              </p>

              <p className="mt-3 text-3xl font-bold">
                {formatCurrency(selectedAccount?.balance ?? 0)}
              </p>

              <p className="mt-4 text-xs text-white/70">
                {selectedAccount?.accountNumber}
              </p>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-teal-50 p-6">
              <h3 className="font-semibold text-[#10243A]">
                Secure demo transfers
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Check your account details and transfer amount before
                confirming. This interface currently creates a preview
                only. It does not update your database or move money.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Transfer;
