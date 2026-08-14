import {
  BadgeCheck,
  Bookmark,
  CalendarDays,
  ChevronRight,
  MapPin,
  Star,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { userApi, type Doctor } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/toast";

export function DoctorResultCard({
  doctor,
  isSaved = false,
  onToggleSave,
}: {
  doctor: Doctor;
  isSaved?: boolean;
  onToggleSave?: (saved: boolean) => void;
}) {
  const isViolet = doctor.color === "violet";
  const { user } = useAuth();
  const { success, info, error: toastError } = useToast();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(isSaved);
  const [saving, setSaving] = useState(false);

  const handleSaveToggle = async () => {
    if (!user) {
      info("Sign in required", "Please sign in to save doctors to your care space.");
      navigate("/auth/login");
      return;
    }
    setSaving(true);
    try {
      if (saved) {
        await userApi.unsaveDoctor(doctor.slug);
        setSaved(false);
        onToggleSave?.(false);
        info("Doctor removed", `${doctor.name} removed from your saved list.`);
      } else {
        await userApi.saveDoctor(doctor.slug);
        setSaved(true);
        onToggleSave?.(true);
        success("Doctor saved!", `${doctor.name} added to your care dashboard.`);
      }
    } catch (err) {
      toastError("Error saving doctor", err instanceof Error ? err.message : "Unable to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="relative rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-float sm:p-6">
      <div className="flex gap-3 sm:gap-4">
        <span
          className={`grid size-12 shrink-0 place-items-center rounded-xl font-display text-sm font-extrabold sm:size-14 ${isViolet ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}
        >
          {doctor.initials}
        </span>
        <div className="min-w-0 flex-1 pr-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h2 className="font-display text-base font-extrabold sm:text-lg">
              <Link className="hover:text-primary transition-colors" to={`/doctors/${doctor.slug}`}>
                {doctor.name}
              </Link>
            </h2>
            {doctor.verified && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-success">
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                Verified
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {doctor.specialty} · {doctor.experience}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1 font-extrabold">
              <Star
                aria-hidden="true"
                className="size-4 fill-amber-400 text-amber-400"
              />
              {doctor.rating}
            </span>
            <Link
              className="font-medium text-primary hover:underline"
              to={`/doctors/${doctor.slug}/reviews`}
            >
              {doctor.reviewCount} reviews
            </Link>
            <span className="text-subtle-foreground">
              {doctor.languages.join(" · ")}
            </span>
          </div>
        </div>

        <button
          onClick={handleSaveToggle}
          disabled={saving}
          aria-label={saved ? `Remove ${doctor.name} from saved` : `Save ${doctor.name}`}
          className={`absolute top-5 right-5 grid size-9 place-items-center rounded-xl border transition ${
            saved
              ? "border-primary bg-primary text-white"
              : "border-border bg-muted/60 text-muted-foreground hover:border-primary/50 hover:text-primary"
          }`}
        >
          <Bookmark className={`size-4 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="mt-5 grid gap-2 border-y border-border py-4 text-sm sm:grid-cols-2">
        <p className="flex items-center gap-2 text-muted-foreground">
          <MapPin aria-hidden="true" className="size-4 text-primary shrink-0" />
          <span className="truncate">{doctor.location}</span>
          <span className="text-subtle-foreground shrink-0">· {doctor.distance}</span>
        </p>
        <p className="flex items-center gap-2 font-bold text-success">
          <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
          {doctor.nextAvailability}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button asChild size="sm">
          <Link to={`/doctors/${doctor.slug}`}>
            View profile <ChevronRight aria-hidden="true" className="size-3.5 ml-1" />
          </Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link to={`/doctors/${doctor.slug}#book`}>Check availability</Link>
        </Button>
      </div>
    </article>
  );
}
