import { Check, Send, Sparkles, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Card } from "@/components/ui/card";
import { doctorApi, type Doctor } from "@/lib/api";

const benefits = [
  "Describe symptoms in your own words",
  "Get matched to the right specialty",
  "See highly reviewed doctors for your concern",
];

export function AiAssistantTeaser() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    doctorApi
      .list("?sort=rating")
      .then((data) => setDoctors(data.slice(0, 2)))
      .catch(() => setError("Unable to load doctor suggestions."))
      .finally(() => setIsLoading(false));
  }, []);
  return (
    <section className="py-16 sm:py-24" id="ai-assistant">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>
            <Sparkles aria-hidden="true" className="size-3.5" /> AI Health
            Assistant
          </Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
            Not sure which specialist you need?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Describe your symptoms naturally. DocRev guides you to the right
            specialty, then makes it simple to compare well-reviewed local
            doctors.
          </p>
          <ul className="mt-6 space-y-3">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 text-sm font-medium"
              >
                <span className="grid size-5 place-items-center rounded-md bg-secondary text-secondary-foreground">
                  <Check aria-hidden="true" className="size-3.5 stroke-[3]" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-7">
            <a href="/ai-assistant">Try AI Assistant</a>
          </Button>
        </div>

        <Card className="p-4 shadow-float sm:p-5">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <span className="grid size-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#2563eb,#7c3aed)] text-white">
              <Sparkles aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-sm font-extrabold">DocRev AI Assistant</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-subtle-foreground">
                <span className="size-1.5 rounded-full bg-success" /> Online now
              </p>
            </div>
          </div>
          <div className="mt-5 space-y-3 text-sm leading-6">
            <p className="ml-auto max-w-[86%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-primary-foreground">
              I've had a persistent cough and a mild fever for about a week.
            </p>
            <div className="max-w-[94%] rounded-2xl rounded-bl-sm bg-muted p-3.5">
              <p>
                That may need a pulmonologist or a general physician. Here are
                highly reviewed doctors near you:
              </p>
              <div className="mt-3 space-y-2">
                {doctors.map((doctor) => (
                  <div
                    key={doctor._id}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5"
                  >
                    <span className="grid size-8 place-items-center rounded-lg bg-secondary text-xs font-extrabold text-secondary-foreground">
                      {doctor.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-extrabold">
                        {doctor.name}
                      </p>
                      <p className="truncate text-[11px] text-subtle-foreground">
                        {doctor.specialty} · {doctor.reviewCount} reviews
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-secondary-foreground">
                      <Star
                        aria-hidden="true"
                        className="size-3 fill-current"
                      />
                      {doctor.rating}
                    </span>
                  </div>
                ))}
                {!doctors.length && (
                  <p className="text-xs text-muted-foreground">
                    {isLoading ? "Loading doctor suggestions…" : error || "No doctor suggestions are available."}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-muted px-3 py-2">
            <span className="flex-1 text-sm text-subtle-foreground">
              Describe your symptoms…
            </span>
            <button
              aria-label="Send message"
              className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"
            >
              <Send aria-hidden="true" className="size-3.5" />
            </button>
          </div>
        </Card>
      </div>
    </section>
  );
}
