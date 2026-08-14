import {
  Check,
  Eye,
  EyeOff,
  HeartPulse,
  KeyRound,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";

import { DocRevLogo } from "@/components/brand/DocRevLogo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/toast";

export function AuthPage() {
  const { mode } = useParams();
  const navigate = useNavigate();
  const { login, signup, user } = useAuth();
  const { success, error: toastError } = useToast();

  const isSignUp = mode === "signup";
  const isLogin = mode === "login";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) {
    return <Navigate replace to={user.role === "admin" ? "/admin" : "/dashboard"} />;
  }

  if (!isLogin && !isSignUp) {
    return <Navigate replace to="/auth/login" />;
  }

  const handleDemoFill = async (demoEmail: string, demoRole: string) => {
    setEmail(demoEmail);
    setPassword("password123");
    setError("");
    setIsSubmitting(true);
    try {
      const loggedUser = await login({ email: demoEmail, password: "password123" });
      success(`Welcome, ${loggedUser.name}!`, `Logged in as ${demoRole}`);
      navigate(loggedUser.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Demo sign in failed. Ensure backend is running and seeded.";
      setError(msg);
      toastError("Sign in failed", msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      if (isSignUp) {
        const loggedUser = await signup({ name, email, password });
        success("Account created!", `Welcome to DocRev, ${loggedUser.name}.`);
        navigate(loggedUser.role === "admin" ? "/admin" : "/dashboard");
      } else {
        const loggedUser = await login({ email, password });
        success(`Welcome back, ${loggedUser.name}!`);
        navigate(loggedUser.role === "admin" ? "/admin" : "/dashboard");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unable to authenticate";
      setError(msg);
      toastError("Authentication error", msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(500px_300px_at_12%_0%,rgba(37,99,235,0.1),transparent_70%),radial-gradient(500px_300px_at_92%_10%,rgba(124,58,237,0.09),transparent_70%)]">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <section className="flex items-center justify-center px-5 py-12 sm:px-8">
          <div className="w-full max-w-md">
            <Link aria-label="DocRev home" to="/">
              <DocRevLogo />
            </Link>

            <p className="mt-10 text-sm font-bold text-primary">
              {isSignUp ? "Join DocRev" : "Welcome back"}
            </p>

            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
              {isSignUp
                ? "Make care decisions with confidence."
                : "Good to see you again."}
            </h1>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {isSignUp
                ? "Create your free account to save doctors, organize your care, and share verified experiences."
                : "Sign in to continue where you left off with your saved doctors and care activity."}
            </p>

            {/* Quick Demo Logins for Interviewers */}
            <div className="mt-6 rounded-xl border border-border bg-muted/70 p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                <Sparkles className="size-3.5 text-primary" />
                Quick demo accounts for review:
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoFill("aarav@docrev.demo", "Patient")}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-extrabold text-foreground transition hover:border-primary hover:text-primary"
                >
                  <UserCheck className="size-3.5" />
                  Patient Demo
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoFill("admin@docrev.demo", "Admin")}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-extrabold text-amber-900 transition hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-300"
                >
                  <KeyRound className="size-3.5" />
                  Admin Demo
                </button>
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={submit}>
              {isSignUp && (
                <label className="block text-sm font-bold">
                  Full name
                  <input
                    className="mt-2 h-11 w-full rounded-lg border border-border bg-card px-3 font-normal outline-none placeholder:text-subtle-foreground focus:ring-2 focus:ring-ring"
                    placeholder="Your name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>
              )}

              <label className="block text-sm font-bold">
                Email address
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-border bg-card px-3 font-normal outline-none placeholder:text-subtle-foreground focus:ring-2 focus:ring-ring"
                  placeholder="you@example.com"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  type="email"
                />
              </label>

              <label className="block text-sm font-bold">
                Password
                <span className="relative mt-2 block">
                  <input
                    className="h-11 w-full rounded-lg border border-border bg-card px-3 pr-11 font-normal outline-none placeholder:text-subtle-foreground focus:ring-2 focus:ring-ring"
                    minLength={8}
                    placeholder="At least 8 characters"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    type={showPassword ? "text" : "password"}
                  />

                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 grid w-11 place-items-center text-subtle-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                    type="button"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </span>
              </label>

              {isSignUp && (
                <label className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                  <input
                    className="mt-0.5 size-3.5 accent-primary"
                    required
                    type="checkbox"
                  />
                  I agree to the Terms of Use and Privacy Policy.
                </label>
              )}

              {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">{error}</p>}
              <Button className="w-full" disabled={isSubmitting} size="lg" type="submit">
                {isSignUp
                  ? isSubmitting ? "Creating account…" : "Create free account"
                  : isSubmitting ? "Signing in…" : "Sign in"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isSignUp
                ? "Already have an account?"
                : "New to DocRev?"}{" "}
              <Link
                className="font-bold text-primary hover:underline"
                to={isSignUp ? "/auth/login" : "/auth/signup"}
              >
                {isSignUp
                  ? "Sign in"
                  : "Create an account"}
              </Link>
            </p>
          </div>
        </section>

        <aside className="hidden bg-[linear-gradient(135deg,#1d4ed8,#7c3aed)] px-14 py-16 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <HeartPulse className="size-9" />

            <h2 className="mt-6 max-w-md font-display text-4xl font-extrabold tracking-[-0.045em]">
              The confidence to choose care well.
            </h2>

            <ul className="mt-8 space-y-5">
              {[
                "Compare real patient experiences",
                "Save trusted doctors and providers",
                "Navigate care with thoughtful guidance",
              ].map((item) => (
                <li
                  className="flex items-center gap-3 text-sm font-semibold"
                  key={item}
                >
                  <span className="grid size-6 place-items-center rounded-md bg-white/15">
                    <Check className="size-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="flex items-center gap-2 text-xs text-white/80">
            <ShieldCheck className="size-4" />
            Your account and information stay private.
          </p>
        </aside>
      </div>
    </main>
  );
}
