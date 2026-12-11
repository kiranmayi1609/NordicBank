import { useEffect,useMemo,useState } from "react";

type Transaction = {
  transactionId: number;
  accountId: number;
  amount: number;
  transactionType: string;
  description: string | null;
  createdAt: string;
};

function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch transactions from the backend API.
  useEffect(() => {
    async function loadTransactions() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/Transactions");

        if (!response.ok) {
          throw new Error("Unable to load transactions.");
        }

        const data: Transaction[] = await response.json();

        setTransactions(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading transactions."
        );
      } finally {
        setLoading(false);
      }
    }

    loadTransactions();
  }, []);

  // Search and filter transactions.
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        (transaction.description ?? "")
          .toLowerCase()
          .includes(searchText) ||
        transaction.transactionType
          .toLowerCase()
          .includes(searchText) ||
        transaction.transactionId.toString().includes(searchText) ||
        transaction.accountId.toString().includes(searchText);

      const matchesFilter =
        filter === "All" ||
        transaction.transactionType.toLowerCase() ===
          filter.toLowerCase();

      return matchesSearch && matchesFilter;
    });
  }, [transactions, search, filter]);

  // Format transaction amounts as EUR.
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("da-DK", {
      style: "currency",
      currency: "DKK",
    }).format(amount);
  };

  // Format transaction dates.
  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-IE", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const totalDeposits = transactions.filter(
    (transaction) =>
      transaction.transactionType.toLowerCase() === "deposit"
  ).length;

  const totalWithdrawals = transactions.filter(
    (transaction) =>
      transaction.transactionType.toLowerCase() === "withdrawal"
  ).length;

  return (
    <div className="dashboard-enter space-y-8">

      {/* Page heading */}
      <div>
        <h1 className="text-3xl font-bold text-[#10243A]">
          Transaction History
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          View, search and manage your recent transactions.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="dashboard-card rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-medium text-slate-500">
            Total Transactions
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#10243A]">
            {transactions.length}
          </h2>
        </div>

        <div className="dashboard-card rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-medium text-slate-500">
            Deposits
          </p>

          <h2 className="mt-3 text-3xl font-bold text-emerald-600">
            {totalDeposits}
          </h2>
        </div>

        <div className="dashboard-card rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-medium text-slate-500">
            Withdrawals
          </p>

          <h2 className="mt-3 text-3xl font-bold text-rose-600">
            {totalWithdrawals}
          </h2>
        </div>

      </div>

      {/* Transaction history section */}
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-7">

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="text-xl font-bold text-[#10243A]">
              Recent Transactions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search and filter your transaction records.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:max-w-sm">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              ⌕
            </span>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search transactions..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-100"
            />
          </div>

        </div>

        {/* Filter and result count */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex flex-wrap gap-2">

            {["All", "Deposit", "Withdrawal"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(type)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === type
                    ? "bg-[#10243A] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                }`}
              >
                {type === "All"
                  ? "All"
                  : type === "Deposit"
                    ? "Deposits"
                    : "Withdrawals"}
              </button>
            ))}

          </div>

          <p className="text-sm text-slate-500">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>

        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600" />

            <p className="mt-4 text-sm text-slate-500">
              Loading transactions...
            </p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="mt-8 rounded-xl bg-rose-50 p-5 text-center">
            <p className="font-medium text-rose-700">
              Unable to load transactions
            </p>

            <p className="mt-2 text-sm text-rose-600">
              {error}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredTransactions.length === 0 && (
          <div className="py-16 text-center">
            <div className="text-4xl text-slate-300">⌕</div>

            <h3 className="mt-3 font-semibold text-slate-700">
              No transactions found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filter.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
              className="mt-4 text-sm font-semibold text-teal-700 hover:text-teal-900"
            >
              Clear search and filters
            </button>
          </div>
        )}

        {/* Transaction table */}
        {!loading && !error && filteredTransactions.length > 0 && (
          <div className="mt-6 overflow-x-auto">

            <table className="w-full min-w-[700px] text-left">

              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-4 font-semibold">
                    Transaction
                  </th>

                  <th className="px-4 py-4 font-semibold">
                    Date
                  </th>

                  <th className="px-4 py-4 font-semibold">
                    Account
                  </th>

                  <th className="px-4 py-4 font-semibold">
                    Type
                  </th>

                  <th className="px-4 py-4 text-right font-semibold">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((transaction) => {
                  const isDeposit =
                    transaction.transactionType.toLowerCase() === "deposit";

                  return (
                    <tr
                      key={transaction.transactionId}
                      className="border-b border-slate-100 transition hover:bg-teal-50/40"
                    >
                      <td className="px-4 py-5">
                        <p className="font-semibold text-slate-800">
                          {transaction.description ||
                            "Account transaction"}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          Transaction ID: {transaction.transactionId}
                        </p>
                      </td>

                      <td className="px-4 py-5 text-sm text-slate-500">
                        {formatDate(transaction.createdAt)}
                      </td>

                      <td className="px-4 py-5 text-sm text-slate-600">
                        Account #{transaction.accountId}
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isDeposit
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {transaction.transactionType}
                        </span>
                      </td>

                      <td
                        className={`px-4 py-5 text-right font-semibold ${
                          isDeposit
                            ? "text-emerald-700"
                            : "text-rose-600"
                        }`}
                      >
                        {isDeposit ? "+" : "-"}
                        {formatAmount(transaction.amount)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Transactions;