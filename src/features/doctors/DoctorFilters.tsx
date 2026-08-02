import { RotateCcw, SlidersHorizontal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { doctorFilters } from "@/mocks/doctors";

type DoctorFiltersProps = {
  isMobile?: boolean;
  onClose?: () => void;
  onReset: () => void;
  selectedSpecialty: string | null;
  setSelectedSpecialty: (specialty: string | null) => void;
};

export function DoctorFilters({ isMobile = false, onClose, onReset, selectedSpecialty, setSelectedSpecialty }: DoctorFiltersProps) {
  return (
    <aside aria-label="Doctor filters" className={isMobile ? "" : "rounded-2xl border border-border bg-card p-5 shadow-card"}>
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-base font-extrabold"><SlidersHorizontal aria-hidden="true" className="size-4 text-primary" />Filters</h2>
        {isMobile ? <Button aria-label="Close filters" onClick={onClose} size="icon" variant="ghost"><X aria-hidden="true" /></Button> : <button className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline" onClick={onReset}><RotateCcw aria-hidden="true" className="size-3" />Reset</button>}
      </div>
      <fieldset className="mt-6">
        <legend className="text-sm font-extrabold">Specialty</legend>
        <div className="mt-3 space-y-2.5">
          {doctorFilters.specialties.map((specialty) => (
            <label key={specialty} className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground">
              <input checked={selectedSpecialty === specialty} className="size-4 accent-primary" name="specialty" onChange={() => setSelectedSpecialty(selectedSpecialty === specialty ? null : specialty)} type="checkbox" />
              {specialty}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6 border-t border-border pt-6">
        <legend className="text-sm font-extrabold">Patient rating</legend>
        <label className="mt-3 flex items-center gap-2.5 text-sm text-muted-foreground"><input className="size-4 accent-primary" type="checkbox" />4.5 and above</label>
        <label className="mt-2.5 flex items-center gap-2.5 text-sm text-muted-foreground"><input className="size-4 accent-primary" type="checkbox" />4.0 and above</label>
      </fieldset>
      <fieldset className="mt-6 border-t border-border pt-6">
        <legend className="text-sm font-extrabold">Availability</legend>
        <label className="mt-3 flex items-center gap-2.5 text-sm text-muted-foreground"><input className="size-4 accent-primary" type="checkbox" />Available today</label>
        <label className="mt-2.5 flex items-center gap-2.5 text-sm text-muted-foreground"><input className="size-4 accent-primary" type="checkbox" />Available this week</label>
      </fieldset>
      {isMobile && <div className="mt-7 flex gap-3"><Button className="flex-1" onClick={onClose}>Show doctors</Button><Button onClick={onReset} variant="outline">Reset</Button></div>}
    </aside>
  );
}
