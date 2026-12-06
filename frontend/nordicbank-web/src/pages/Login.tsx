
import { useState } from "react";
import { Link } from "react-router-dom";
import LoginPromoPanel from "../components/LoginPromoPanel";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert("Login form submitted. Backend authentication is not connected yet.");
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">

      {/* LEFT SIDE: Animated promotional banners */}
      <LoginPromoPanel />

      {/* RIGHT SIDE: Login form */}
      <div className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-md">

          <div className="mb-10 lg:hidden">
            <h1 className="text-3xl font-bold text-[#10243A]">
              Nordic<span className="text-teal-600">Bank</span>
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Your digital banking experience.
            </p>
          </div>

          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              Welcome back
            </p>
            <h2 className="mt-3 text-4xl font-bold text-[#10243A]">
              Sign in to your account
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Enter your details to access your NordicBank dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="demo@nordicbank.com"
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between">
                <label className="text-sm font-medium text-slate-700">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-teal-700 hover:text-teal-900"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-20 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-teal-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-3 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              Remember me
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#10243A] px-4 py-3.5 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-xl"
            >
              Sign in
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-teal-700 hover:text-teal-900"
            >
              Create account
            </Link>
          </p>

          <p className="mt-10 text-center text-xs text-slate-400">
            NordicBank is a demonstration banking application.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
