import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2, MessageSquare } from "lucide-react";
import { useLogin } from "../hooks/useLogin.ts";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { loading, login } = useLogin();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await login(username, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="app-shell w-full max-w-md rounded-[28px] border border-white/70 p-2.5 shadow-shell">
        <div className="rounded-[22px] border border-hairline bg-white p-7 sm:p-9">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-obsidian text-white">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-ink">Welcome back</h1>
              <p className="text-xs text-muted">Sign in to continue your conversations</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="login-username"
                className="block text-xs font-medium uppercase tracking-wider text-muted"
              >
                Username
              </label>
              <input
                id="login-username"
                type="text"
                autoComplete="username"
                placeholder="alex.morgan"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full rounded-2xl border border-hairline bg-canvas/70 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="block text-xs font-medium uppercase tracking-wider text-muted"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-2xl border border-hairline bg-canvas/70 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3 text-sm font-medium text-white transition hover:bg-obsidian/90 active:scale-[0.99] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted">
            New here?{" "}
            <Link
              to="/signup"
              className="font-semibold text-ink underline-offset-4 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
