
import AccountSummary from "../components/AccountSummary";

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Dashboard heading */}
      <div>
        <h1 className="text-3xl font-bold text-[#10243A]">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Welcome back! Here is your financial overview.
        </p>
      </div>

      {/* Account summary */}
      <AccountSummary />

      {/* Recent activity section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#10243A]">
              Recent Activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your latest banking activity.
            </p>
          </div>
          <span className="text-sm font-medium text-teal-700">
            Demo account
          </span>
        </div>

        <div className="mt-6 rounded-xl bg-slate-50 p-5 text-center">
          <p className="text-sm text-slate-500">
            Recent transactions will appear here.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;

