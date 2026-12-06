
function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Dashboard heading */}
      <div>
        <h1 className="text-3xl font-bold text-[#10243A]">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your accounts and track your finances.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

        {/* Balance card */}
        <div className="rounded-2xl bg-[#10243A] p-6 text-white shadow-lg">
          <p className="text-sm text-slate-300">Total Balance</p>
          <h2 className="mt-4 text-3xl font-bold">€1,800.00</h2>
          <p className="mt-3 text-sm text-teal-300">
            Across your demo accounts
          </p>
          <div className="mt-6 border-t border-slate-600 pt-4">
            <p className="text-xs text-slate-400">Available demo balance</p>
          </div>
        </div>

        {/* Accounts card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Accounts
          </p>
          <h2 className="mt-4 text-3xl font-bold text-[#10243A]">2</h2>
          <p className="mt-3 text-sm text-slate-500">
            Active demo accounts
          </p>
        </div>

        {/* Transactions card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Transactions
          </p>
          <h2 className="mt-4 text-3xl font-bold text-[#10243A]">3</h2>
          <p className="mt-3 text-sm text-slate-500">
            Sample transactions
          </p>
        </div>

      </div>

      {/* Quick actions */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-[#10243A]">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-4">
          <button className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800">
            View Accounts
          </button>

          <button className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            View Transactions
          </button>
        </div>
      </div>

      {/* Recent transactions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#10243A]">
            Recent Transactions
          </h2>
          <span className="text-sm font-medium text-teal-700">
            Demo activity
          </span>
        </div>

        <div className="space-y-5">

          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <p className="font-medium text-slate-800">Initial Deposit</p>
              <p className="mt-1 text-xs text-slate-500">Sample deposit</p>
            </div>
            <span className="font-semibold text-teal-700">+€1,500.00</span>
          </div>

          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <p className="font-medium text-slate-800">Cash Withdrawal</p>
              <p className="mt-1 text-xs text-slate-500">Sample withdrawal</p>
            </div>
            <span className="font-semibold text-red-600">-€200.00</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Savings Deposit</p>
              <p className="mt-1 text-xs text-slate-500">Sample deposit</p>
            </div>
            <span className="font-semibold text-teal-700">+€500.00</span>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
