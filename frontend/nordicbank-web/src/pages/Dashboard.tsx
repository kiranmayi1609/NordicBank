
function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">

      {/* Dashboard heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Welcome to your NordicBank account overview.
        </p>
      </div>

      {/* Dashboard summary cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

        {/* Total Balance */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-sm font-medium text-slate-500">
            Total Balance
          </h3>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            kr 1,800.00
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            Across your demo accounts
          </p>
        </div>

        {/* Total Accounts */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-sm font-medium text-slate-500">
            Total Accounts
          </h3>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            2
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            Active demo accounts
          </p>
        </div>

        {/* Total Transactions */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-sm font-medium text-slate-500">
            Total Transactions
          </h3>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            3
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            Sample transactions
          </p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;

