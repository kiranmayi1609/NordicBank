
function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-6 md:px-10">

      <div>
        <h2 className="text-lg font-semibold text-[#10243A]">
          Welcome back!
        </h2>
        <p className="text-sm text-slate-500">
          Here is your financial overview.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100"
        >
          ♧
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-teal-600" />
        </button>

        <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-semibold text-teal-800">
            DU
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Demo User
            </p>
            <p className="text-xs text-slate-500">Personal Account</p>
          </div>
        </div>
      </div>

    </header>
  );
}

export default Header;
