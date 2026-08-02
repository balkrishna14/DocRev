import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { DoctorFilters } from "@/features/doctors/DoctorFilters";
import { DoctorResultCard } from "@/features/doctors/DoctorResultCard";
import { doctorResults } from "@/mocks/doctors";

export function DoctorsPage() {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const results = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    return doctorResults.filter((doctor) => {
      const matchesSpecialty = !selectedSpecialty || doctor.specialty.toLowerCase() === selectedSpecialty.toLowerCase();
      const matchesSearch = !search || `${doctor.name} ${doctor.specialty}`.toLowerCase().includes(search);
      return matchesSpecialty && matchesSearch;
    });
  }, [searchTerm, selectedSpecialty]);

  const resetFilters = () => {
    setSelectedSpecialty(null);
    setSearchTerm("");
  };

  return (
    <main className="bg-muted pb-16 sm:pb-24">
      <section className="bg-background py-10 sm:py-14">
        <div className="page-shell">
          <p className="text-sm font-bold text-primary">Find doctors</p>
          <h1 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">Find a doctor you’ll feel good about.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">Compare credible patient experiences, verified credentials, and availability in one calm place.</p>
          <div className="mt-7 grid gap-2 rounded-2xl border border-border bg-card p-2 shadow-card md:grid-cols-[1fr_0.72fr_auto]">
            <label className="flex items-center gap-2 rounded-xl px-3 py-2.5 md:border-r md:border-border"><Search aria-hidden="true" className="size-4 text-primary" /><input className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle-foreground" onChange={(event) => setSearchTerm(event.target.value)} placeholder="Specialty or doctor name" value={searchTerm} /></label>
            <label className="flex items-center gap-2 rounded-xl px-3 py-2.5"><MapPin aria-hidden="true" className="size-4 text-primary" /><input className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle-foreground" defaultValue="Bengaluru" /></label>
            <Button className="rounded-xl" onClick={() => undefined}>Search</Button>
          </div>
        </div>
      </section>

      <section className="page-shell pt-8 sm:pt-10">
        <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <div className="hidden lg:block"><DoctorFilters onReset={resetFilters} selectedSpecialty={selectedSpecialty} setSelectedSpecialty={setSelectedSpecialty} /></div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><p className="text-sm text-muted-foreground"><strong className="text-foreground">{results.length} doctors</strong> near Bengaluru</p><p className="mt-1 text-xs text-subtle-foreground">Profiles are verified before publication.</p></div>
              <div className="flex items-center gap-2">
                <Button className="lg:hidden" onClick={() => setIsFiltersOpen(true)} size="sm" variant="outline"><SlidersHorizontal aria-hidden="true" />Filters</Button>
                <label className="sr-only" htmlFor="sort-doctors">Sort results</label>
                <select className="h-9 rounded-lg border border-border bg-card px-3 text-xs font-bold outline-none focus:ring-2 focus:ring-ring" id="sort-doctors" defaultValue="recommended"><option value="recommended">Recommended</option><option value="rating">Highest rated</option><option value="distance">Nearest</option></select>
              </div>
            </div>
            <div className="mt-5 space-y-4">
              {results.length ? results.map((doctor) => <DoctorResultCard doctor={doctor} key={doctor.id} />) : <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center"><h2 className="font-display text-lg font-extrabold">No doctors match those filters.</h2><p className="mt-2 text-sm text-muted-foreground">Try clearing a filter or searching a different specialty.</p><Button className="mt-5" onClick={resetFilters} variant="outline">Reset filters</Button></div>}
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isFiltersOpen && <motion.div animate={{ opacity: 1 }} className="fixed inset-0 z-[60] bg-foreground/20 p-4 lg:hidden" exit={{ opacity: 0 }} initial={{ opacity: 0 }} onClick={() => setIsFiltersOpen(false)}><motion.div animate={{ y: 0 }} className="ml-auto h-full max-w-sm overflow-y-auto rounded-2xl bg-card p-5 shadow-float" exit={{ y: 24 }} initial={{ y: 24 }} onClick={(event) => event.stopPropagation()}><DoctorFilters isMobile onClose={() => setIsFiltersOpen(false)} onReset={resetFilters} selectedSpecialty={selectedSpecialty} setSelectedSpecialty={setSelectedSpecialty} /></motion.div></motion.div>}
      </AnimatePresence>
    </main>
  );
}
