import { RotateCcw, SlidersHorizontal, Star, X } from "lucide-react";

import { Button } from "@/components/ui/button";

type DoctorFiltersProps = {
  isMobile?: boolean;
  onClose?: () => void;
  onReset: () => void;
  selectedSpecialty: string | null;
  setSelectedSpecialty: (specialty: string | null) => void;
  specialties: string[];
  minRating: number | null;
  setMinRating: (rating: number | null) => void;
  availability: string | null;
  setAvailability: (availability: string | null) => void;
};

export function DoctorFilters({
  isMobile = false,
  onClose,
  onReset,
  selectedSpecialty,
  setSelectedSpecialty,
  specialties,
  minRating,
  setMinRating,
  availability,
  setAvailability,
}: DoctorFiltersProps) {
  return (
    <aside
      aria-label="Doctor filters"
      className={
        isMobile
          ? ""
          : "rounded-2xl border border-border bg-card p-5 shadow-card"
      }
    >
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-base font-extrabold">
          <SlidersHorizontal
            aria-hidden="true"
            className="size-4 text-primary"
          />
          Filters
        </h2>
        {isMobile ? (
          <Button
            aria-label="Close filters"
            onClick={onClose}
            size="icon"
            variant="ghost"
          >
            <X aria-hidden="true" />
          </Button>
        ) : (
          <button
            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            onClick={onReset}
          >
            <RotateCcw aria-hidden="true" className="size-3" />
            Reset
          </button>
        )}
      </div>
      <fieldset className="mt-6">
        <legend className="text-sm font-extrabold">Specialty</legend>
        <div className="mt-3 space-y-2.5">
          {specialties.map((specialty) => (
            <label
              key={specialty}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <input
                checked={selectedSpecialty === specialty}
                className="size-4 accent-primary"
                name="specialty"
                onChange={() =>
                  setSelectedSpecialty(
                    selectedSpecialty === specialty ? null : specialty,
                  )
                }
                type="checkbox"
              />
              {specialty}
            </label>
          ))}
          {!specialties.length && (
            <p className="text-sm text-muted-foreground">No specialties available.</p>
          )}
        </div>
      </fieldset>
      <fieldset className="mt-6 border-t border-border pt-6">
        <legend className="text-sm font-extrabold">Patient rating</legend>
        <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground">
          <input
            checked={minRating === 4.5}
            className="size-4 accent-primary"
            onChange={() => setMinRating(minRating === 4.5 ? null : 4.5)}
            type="checkbox"
          />
          <span className="flex items-center gap-1">
            4.5 and above <Star className="size-3 fill-amber-400 text-amber-400 inline" />
          </span>
        </label>
        <label className="mt-2.5 flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground">
          <input
            checked={minRating === 4.0}
            className="size-4 accent-primary"
            onChange={() => setMinRating(minRating === 4.0 ? null : 4.0)}
            type="checkbox"
          />
          <span className="flex items-center gap-1">
            4.0 and above <Star className="size-3 fill-amber-400 text-amber-400 inline" />
          </span>
        </label>
      </fieldset>
      <fieldset className="mt-6 border-t border-border pt-6">
        <legend className="text-sm font-extrabold">Availability</legend>
        <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground">
          <input
            checked={availability === "today"}
            className="size-4 accent-primary"
            onChange={() => setAvailability(availability === "today" ? null : "today")}
            type="checkbox"
          />
          Available today
        </label>
        <label className="mt-2.5 flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground">
          <input
            checked={availability === "tomorrow"}
            className="size-4 accent-primary"
            onChange={() => setAvailability(availability === "tomorrow" ? null : "tomorrow")}
            type="checkbox"
          />
          Available this week
        </label>
      </fieldset>
      {isMobile && (
        <div className="mt-7 flex gap-3">
          <Button className="flex-1" onClick={onClose}>
            Show doctors
          </Button>
          <Button onClick={onReset} variant="outline">
            Reset
          </Button>
        </div>
      )}
    </aside>
  );
}
