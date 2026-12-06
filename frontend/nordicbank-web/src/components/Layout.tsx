
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function Layout() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="p-6 md:p-10">
          <Outlet />
        </div>
      </main>

    </div>
  );
}

export default Layout;
