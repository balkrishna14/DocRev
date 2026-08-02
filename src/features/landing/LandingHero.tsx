import { MapPin, Search, Sparkles, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { landingStats } from "@/mocks/landing";

export function LandingHero() {
  return (
    <section className="overflow-hidden bg-[radial-gradient(520px_340px_at_16%_0%,rgba(37,99,235,0.1),transparent_70%),radial-gradient(520px_340px_at_86%_8%,rgba(124,58,237,0.09),transparent_70%)] pb-14 pt-16 sm:pb-20 sm:pt-24">
      <div className="page-shell text-center">
        <Eyebrow>
          <Star aria-hidden="true" className="size-3.5 fill-current" />
          Trusted by 50,000+ patients
        </Eyebrow>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.05em] text-balance sm:text-5xl lg:text-6xl">
          Choose your doctor <span className="gradient-text">with confidence.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          Find the right specialist through trusted patient experiences—and an AI assistant that understands your concerns in seconds.
        </p>

        <form className="mx-auto mt-8 grid max-w-3xl gap-2 rounded-2xl border border-border bg-card p-2 text-left shadow-float md:grid-cols-[1fr_0.8fr_auto]" onSubmit={(event) => event.preventDefault()}>
          <label className="rounded-xl px-3 py-2.5 md:border-r md:border-border">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.12em] text-subtle-foreground">What can we help with?</span>
            <span className="mt-1 flex items-center gap-2">
              <Search aria-hidden="true" className="size-4 text-primary" />
              <input className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle-foreground" placeholder="Chest pain, skin rash, toothache…" />
            </span>
          </label>
          <label className="rounded-xl px-3 py-2.5">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.12em] text-subtle-foreground">Location</span>
            <span className="mt-1 flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 text-primary" />
              <input className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle-foreground" placeholder="City or ZIP code" />
            </span>
          </label>
          <Button className="h-auto min-h-12 rounded-xl px-5" type="submit">Find doctors</Button>
        </form>

        <p className="mt-3 text-sm text-subtle-foreground">
          Not sure what you need?{" "}
          <a className="font-bold text-primary hover:underline" href="#ai-assistant">
            Ask our AI Health Assistant <span aria-hidden="true">→</span>
          </a>
        </p>

        <dl className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-x-7 gap-y-3 sm:gap-x-10">
          {landingStats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-1.5">
              <dt className="order-2 text-xs text-subtle-foreground">{stat.label}</dt>
              <dd className="font-display text-base font-extrabold tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
