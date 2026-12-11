import {useState} from "react";

function Transfer(){
    const [fromAccount,setFromAccount]= useState("1000000001");
    const[toAccount,setToAccount]= useState("");
    const[amount,setAmount]=useState("");
    const[reference,setReference]=useState("");
    const[error,setError]=useState("");
    const[confirmed,setConfirmed]=useState(false);

    const accounts =[
    { number: "1000000001", name: "Main Account", balance: 1300 },
    { number: "1000000002", name: "Savings Account", balance: 500 },
    ];

    const selectedAccount=accounts.find((account)=>account.number===fromAccount);

     const formatCurrency = (value: number) =>
    new Intl.NumberFormat("da-DK", {
      style: "currency",
      currency: "DKK",
    }).format(value);

  const handleTransfer = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const transferAmount = Number(amount);

    if (!toAccount.trim()) {
      setError("Please enter a destination account number.");
      return;
    }

    if (toAccount.trim() === fromAccount) {
      setError("Source and destination accounts must be different.");
      return;
    }

    if (!Number.isFinite(transferAmount) || transferAmount <= 0) {
      setError("Please enter a valid transfer amount.");
      return;
    }

    if (selectedAccount && transferAmount > selectedAccount.balance) {
      setError("Insufficient demo account balance.");
      return;
    }

    setConfirmed(true);
  };

  const resetForm = () => {
    setToAccount("");
    setAmount("");
    setReference("");
    setError("");
    setConfirmed(false);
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

          <div className="mt-7 space-y-4 rounded-2xl bg-slate-50 p-5 text-left">
            <div className="flex justify-between gap-4">
              <span className="text-sm text-slate-500">From account</span>
              <span className="text-sm font-semibold text-[#10243A]">
                {fromAccount}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-sm text-slate-500">To account</span>
              <span className="text-sm font-semibold text-[#10243A]">
                {toAccount}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-sm text-slate-500">Amount</span>
              <span className="font-bold text-teal-700">
                {formatCurrency(Number(amount))}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-sm text-slate-500">Reference</span>
              <span className="text-sm font-medium text-[#10243A]">
                {reference || "Internal transfer"}
              </span>
            </div>
          </div>

          <button
            onClick={resetForm}
            className="mt-7 w-full rounded-xl bg-[#10243A] px-5 py-3 font-semibold text-white transition hover:bg-teal-800"
          >
            Create another transfer
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <form
            onSubmit={handleTransfer}
            className="space-y-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 lg:col-span-2 md:p-8"
          >
            <div>
              <h2 className="text-xl font-bold text-[#10243A]">
                Transfer details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter the account and payment information.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                From account
              </label>

              <select
                value={fromAccount}
                onChange={(event) => setFromAccount(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                {accounts.map((account) => (
                  <option key={account.number} value={account.number}>
                    {account.name} — {account.number}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Destination account number
              </label>

              <input
                type="text"
                value={toAccount}
                onChange={(event) => setToAccount(event.target.value)}
                placeholder="Enter destination account number"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Transfer amount (DKK)
              </label>

              <div className="relative">
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-16 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                  DKK
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Payment reference (optional)
              </label>

              <input
                type="text"
                value={reference}
                onChange={(event) => setReference(event.target.value)}
                placeholder="e.g. Monthly savings"
                maxLength={100}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 p-4 text-sm font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#10243A] to-teal-700 px-5 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Review transfer →
            </button>
          </form>

          <div className="space-y-5">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#10243A] via-[#123D50] to-[#0F766E] p-6 text-white shadow-xl">
              <p className="text-sm text-teal-100">
                Available balance
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                {formatCurrency(selectedAccount?.balance ?? 0)}
              </h2>

              <p className="mt-4 text-xs text-white/60">
                {selectedAccount?.name}
              </p>

              <div className="mt-6 border-t border-white/15 pt-4">
                <p className="text-xs text-teal-100">
                  Account number
                </p>
                <p className="mt-1 font-semibold tracking-wider">
                  {fromAccount}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-5">
              <h3 className="font-bold text-[#10243A]">
                <span className="mr-2">ⓘ</span>
                Transfer information
              </h3>

              <ul className="mt-3 space-y-3 text-sm text-slate-600">
                <li>• Check the destination account number.</li>
                <li>• Make sure you have sufficient funds.</li>
                <li>• Review all details before confirming.</li>
                <li>• This is a simulated banking interface.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Transfer;

