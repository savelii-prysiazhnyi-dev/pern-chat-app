import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2, MessageSquare } from "lucide-react";
import GenderSelector from "../components/GenderSelector.tsx";
import { SignupInputs, useSignup } from "../hooks/useSignup.ts";

export default function SignUp() {
  const [inputs, setInputs] = useState<SignupInputs>({
    fullName: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const { loading, signup } = useSignup();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await signup(inputs);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="app-shell w-full max-w-md rounded-[28px] border border-white/70 p-2.5 shadow-shell">
        <div className="rounded-[22px] border border-hairline bg-white p-7 sm:p-9">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-obsidian text-white">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-ink">Create account</h1>
              <p className="text-xs text-muted">Start messaging in real time</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1.5">
              <label
                htmlFor="signup-fullname"
                className="block text-xs font-medium uppercase tracking-wider text-muted"
              >
                Full Name
              </label>
              <input
                id="signup-fullname"
                type="text"
                placeholder="Alexander Jameson"
                value={inputs.fullName}
                onChange={(e) => setInputs({ ...inputs, fullName: e.target.value })}
                required
                className="w-full rounded-2xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="signup-username"
                className="block text-xs font-medium uppercase tracking-wider text-muted"
              >
                Username
              </label>
              <input
                id="signup-username"
                type="text"
                autoComplete="username"
                placeholder="alex.jameson"
                value={inputs.username}
                onChange={(e) => setInputs({ ...inputs, username: e.target.value })}
                required
                className="w-full rounded-2xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="signup-password"
                  className="block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Min 6 chars"
                  value={inputs.password}
                  onChange={(e) => setInputs({ ...inputs, password: e.target.value })}
                  required
                  className="w-full rounded-2xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition focus:border-obsidian focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="signup-confirm"
                  className="block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Confirm
                </label>
                <input
                  id="signup-confirm"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Repeat password"
                  value={inputs.confirmPassword}
                  onChange={(e) => setInputs({ ...inputs, confirmPassword: e.target.value })}
                  required
                  className="w-full rounded-2xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition focus:border-obsidian focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <GenderSelector
              selectedGender={inputs.gender}
              onSelect={(gender) => setInputs({ ...inputs, gender })}
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3 text-sm font-medium text-white transition hover:bg-obsidian/90 active:scale-[0.99] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-muted">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-ink underline-offset-4 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
