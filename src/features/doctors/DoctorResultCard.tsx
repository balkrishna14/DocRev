import { BadgeCheck, CalendarDays, ChevronRight, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import type { doctorResults } from "@/mocks/doctors";

type Doctor = (typeof doctorResults)[number];

export function DoctorResultCard({ doctor }: { doctor: Doctor }) {
  const isViolet = doctor.color === "violet";

  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-float sm:p-6">
      <div className="flex gap-3 sm:gap-4">
        <span className={`grid size-12 shrink-0 place-items-center rounded-xl font-display text-sm font-extrabold sm:size-14 ${isViolet ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}>{doctor.initials}</span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h2 className="font-display text-base font-extrabold sm:text-lg">{doctor.name}</h2>
            {doctor.verified && <span className="inline-flex items-center gap-1 text-xs font-bold text-success"><BadgeCheck aria-hidden="true" className="size-3.5" />Verified</span>}
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">{doctor.specialty} · {doctor.experience}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1 font-extrabold"><Star aria-hidden="true" className="size-4 fill-primary text-primary" />{doctor.rating}</span>
            <a className="font-medium text-primary hover:underline" href="#reviews">{doctor.reviewCount} reviews</a>
            <span className="text-subtle-foreground">{doctor.languages.join(" · ")}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-2 border-y border-border py-4 text-sm sm:grid-cols-2">
        <p className="flex items-center gap-2 text-muted-foreground"><MapPin aria-hidden="true" className="size-4 text-primary" />{doctor.location} <span className="text-subtle-foreground">· {doctor.distance}</span></p>
        <p className="flex items-center gap-2 font-bold text-success"><CalendarDays aria-hidden="true" className="size-4" />{doctor.nextAvailability}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button asChild size="sm"><Link to={`/doctors/${doctor.id}`}>View profile <ChevronRight aria-hidden="true" /></Link></Button>
        <Button asChild size="sm" variant="outline"><Link to={`/doctors/${doctor.id}#book`}>Check availability</Link></Button>
      </div>
    </article>
  );
}
