import { BadgeCheck, Eye, ShieldCheck, Sparkles } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { trustReasons } from "@/mocks/landing";

const iconByName = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  eye: Eye,
  "badge-check": BadgeCheck,
};
const toneByName = {
  success: "border-t-success bg-[#dcfce7] text-[#15803d]",
  violet: "border-t-[#7c3aed] bg-accent text-accent-foreground",
  blue: "border-t-primary bg-secondary text-secondary-foreground",
  amber: "border-t-warning bg-[#fef3c7] text-[#b45309]",
};

export function TrustReasons() {
  return (
    <section className="bg-muted py-16 sm:py-24" id="why-docrev">
      <div className="page-shell">
        <SectionHeading
          eyebrow="Why trust DocRev"
          title="Built on evidence, not opinion."
          description="Healthcare decisions deserve clear information from experiences you can trust."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustReasons.map((reason) => {
            const Icon = iconByName[reason.icon];
            const tone = toneByName[reason.tone];
            return (
              <Card
                key={reason.title}
                className={`border-t-3 p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-float ${tone.split(" ")[0]}`}
              >
                <CardContent className="p-0">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em] ${tone.split(" ").slice(1).join(" ")}`}
                  >
                    {reason.badge}
                  </span>
                  <span
                    className={`mt-4 grid size-10 place-items-center rounded-xl ${tone.split(" ").slice(1).join(" ")}`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-extrabold">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {reason.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
