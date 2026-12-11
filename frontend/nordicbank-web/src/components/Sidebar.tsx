
import { NavLink } from "react-router-dom";

function Sidebar() {
  const navItems = [
    { name: "Dashboard", path: "/", icon: "⌂" },
    { name: "Accounts", path: "/accounts", icon: "▣" },
    { name: "Transactions", path: "/transactions", icon: "⇄" },
    { name: "Profile", path: "/profile", icon: "◉" },
  ];

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#10243A] px-5 py-7 text-white">

      <div className="mb-12 px-2">
        <h1 className="text-2xl font-bold tracking-wide">
          Nordic<span className="text-teal-400">Bank</span>
        </h1>
        <p className="mt-1 text-xs tracking-[3px] text-slate-400">
          DIGITAL BANKING
        </p>
      </div>

      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
        Main Menu
      </p>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 ${
                isActive
                  ? "bg-teal-700 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-sm font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-xl border border-slate-700 bg-slate-800/50 p-4">
        <p className="text-sm font-semibold">NordicBank Demo</p>
        <p className="mt-1 text-xs text-slate-400">
          Portfolio banking application
        </p>
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        © 2026 NordicBank
      </p>
    </aside>
  );
}

export default Sidebar;
