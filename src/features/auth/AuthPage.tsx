import {
  Check,
  Eye,
  EyeOff,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import { DocRevLogo } from "@/components/brand/DocRevLogo";
import { Button } from "@/components/ui/button";

export function AuthPage() {
  const { mode } = useParams();

  const isSignUp = mode === "signup";
  const isLogin = mode === "login";

  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isLogin && !isSignUp) {
    return <Navigate replace to="/auth/login" />;
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(500px_300px_at_12%_0%,rgba(37,99,235,0.1),transparent_70%),radial-gradient(500px_300px_at_92%_10%,rgba(124,58,237,0.09),transparent_70%)]">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        {/* Left Section */}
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

            {submitted ? (
              <div className="mt-7 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4 text-sm text-[#166534]">
                <strong>Demo form submitted.</strong> Authentication will be
                connected when the backend is introduced.
              </div>
            ) : (
              <form className="mt-7 space-y-4" onSubmit={submit}>
                {isSignUp && (
                  <label className="block text-sm font-bold">
                    Full name
                    <input
                      className="mt-2 h-11 w-full rounded-lg border border-border bg-card px-3 font-normal outline-none placeholder:text-subtle-foreground focus:ring-2 focus:ring-ring"
                      placeholder="Your name"
                      required
                    />
                  </label>
                )}

                <label className="block text-sm font-bold">
                  Email address
                  <input
                    className="mt-2 h-11 w-full rounded-lg border border-border bg-card px-3 font-normal outline-none placeholder:text-subtle-foreground focus:ring-2 focus:ring-ring"
                    placeholder="you@example.com"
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
                      required
                      type={showPassword ? "text" : "password"}
                    />

                    <button
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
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

                {!isSignUp && (
                  <a
                    className="block text-right text-xs font-bold text-primary hover:underline"
                    href="#forgot-password"
                  >
                    Forgot password?
                  </a>
                )}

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

                <Button className="w-full" size="lg" type="submit">
                  {isSignUp
                    ? "Create free account"
                    : "Sign in"}
                </Button>
              </form>
            )}

            <div className="my-6 flex items-center gap-3 text-xs text-subtle-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
              or
            </div>

            <Button className="w-full" variant="outline">
              <span className="font-display text-base text-primary">
                G
              </span>
              Continue with Google
            </Button>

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

        {/* Right Section */}
        <aside className="hidden bg-[linear-gradient(135deg,#1d4ed8,#7c3aed)] px-14 py-16 text-white lg:flex lg:flex-col lg:justify-between">
          {/* <Link aria-label="DocRev home" to="/">
            <DocRevLogo className="[&_.gradient-text]:bg-none [&_.gradient-text]:text-white" />
          </Link> */}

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