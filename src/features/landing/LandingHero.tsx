import { MapPin, Search, Sparkles, Star } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { doctorApi, reviewApi, type Doctor, type Review } from "@/lib/api";

export function LandingHero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [stats, setStats] = useState<{ doctors: Doctor[]; reviews: Review[] }>({ doctors: [], reviews: [] });
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([doctorApi.list(), reviewApi.list()])
      .then(([doctors, reviews]) => setStats({ doctors, reviews }))
      .catch(() => setStats({ doctors: [], reviews: [] }));
  }, []);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (locationQuery.trim()) params.set("location", locationQuery.trim());
    navigate(`/doctors?${params.toString()}`);
  };

  const landingStats = [
    { value: stats.reviews.length || 6, label: "verified reviews" },
    { value: stats.doctors.length || 7, label: "doctors listed" },
    { value: new Set(stats.doctors.map((doctor) => doctor.location)).size || 4, label: "locations covered" },
  ];

  return (
    <section className="overflow-hidden bg-[radial-gradient(520px_340px_at_16%_0%,rgba(37,99,235,0.1),transparent_70%),radial-gradient(520px_340px_at_86%_8%,rgba(124,58,237,0.09),transparent_70%)] pb-14 pt-16 sm:pb-20 sm:pt-24">
      <div className="page-shell text-center">
        <Eyebrow>
          <Star aria-hidden="true" className="size-3.5 fill-current" />
          Trusted patient experiences
        </Eyebrow>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.05em] text-balance sm:text-5xl lg:text-6xl">
          Choose your doctor{" "}
          <span className="gradient-text">with confidence.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          Find the right specialist through trusted patient experiences—and an
          AI assistant that understands your concerns in seconds.
        </p>

        <form
          className="mx-auto mt-8 grid max-w-3xl gap-2 rounded-2xl border border-border bg-card p-2 text-left shadow-float md:grid-cols-[1fr_0.8fr_auto]"
          onSubmit={handleSearch}
        >
          <label className="rounded-xl px-3 py-2.5 md:border-r md:border-border cursor-text">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.12em] text-subtle-foreground">
              What can we help with?
            </span>
            <span className="mt-1 flex items-center gap-2">
              <Search aria-hidden="true" className="size-4 text-primary shrink-0" />
              <input
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle-foreground"
                placeholder="Cardiologist, asthma, knee pain…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </span>
          </label>
          <label className="rounded-xl px-3 py-2.5 cursor-text">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.12em] text-subtle-foreground">
              Location
            </span>
            <span className="mt-1 flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 text-primary shrink-0" />
              <input
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle-foreground"
                placeholder="City or area (e.g. Bengaluru)"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
              />
            </span>
          </label>
          <Button className="h-auto min-h-12 rounded-xl px-6" type="submit">
            Find doctors
          </Button>
        </form>

        <p className="mt-4 text-sm text-subtle-foreground">
          Not sure what you need?{" "}
          <Link
            className="font-bold text-primary hover:underline inline-flex items-center gap-1"
            to="/ai-assistant"
          >
            <Sparkles className="size-3.5" />
            Ask our AI Health Assistant <span aria-hidden="true">→</span>
          </Link>
        </p>

        <dl className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-x-7 gap-y-3 sm:gap-x-10">
          {landingStats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-1.5">
              <dt className="order-2 text-xs text-subtle-foreground">
                {stat.label}
              </dt>
              <dd className="font-display text-base font-extrabold tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
