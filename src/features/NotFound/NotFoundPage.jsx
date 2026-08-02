import { Compass, Search, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function NotFoundPage() {
  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-[radial-gradient(520px_300px_at_8%_0%,rgba(37,99,235,0.09),transparent_70%),radial-gradient(500px_320px_at_96%_20%,rgba(124,58,237,0.08),transparent_70%)] py-16 sm:py-24">
      {/* Wandering pin path — the "lost" motif, quiet and out of the way */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
      >
        <path
          d="M -50 650 C 200 720, 340 480, 560 520 S 820 700, 1000 420 S 1150 120, 1300 160"
          fill="none"
          stroke="#c7d2fe"
          strokeDasharray="2 14"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>

      <div className="page-shell relative">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>
            <Compass aria-hidden="true" className="size-3.5" />
            Error 404
          </Eyebrow>

          <p
            aria-hidden="true"
            className="mt-6 font-display text-[7rem] font-extrabold leading-none tracking-[-0.05em] text-transparent bg-clip-text bg-[linear-gradient(135deg,#2563eb,#7c3aed)] sm:text-[9rem]"
          >
            404
          </p>

          <h1 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
            This page didn&rsquo;t make it to the appointment.
          </h1>
          <p className="mt-4 text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            The link may be outdated, or the page has moved. Let&rsquo;s get
            you back to something useful.
          </p>

          <div className="mx-auto mt-10 flex max-w-lg flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link to="/">
                <Stethoscope aria-hidden="true" className="size-4" />
                Back to home
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/doctors">
                <Search aria-hidden="true" className="size-4" />
                Find doctors
              </Link>
            </Button>
          </div>

          <p className="mt-8 text-xs text-subtle-foreground">
            Not sure what you need?{" "}
            <Link
              className="font-bold text-primary hover:underline"
              to="/ai-assistant"
            >
              Ask our AI Health Assistant &rarr;
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
